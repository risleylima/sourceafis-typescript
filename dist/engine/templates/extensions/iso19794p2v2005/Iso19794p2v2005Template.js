"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2005Template = void 0;
const Iso19794p2v2005Fingerprint_1 = require("./Iso19794p2v2005Fingerprint");
class Iso19794p2v2005Template {
    constructor() {
        this.sensorCertified = false;
        this.sensorId = 0;
        this.width = 0;
        this.height = 0;
        this.resolutionX = 197;
        this.resolutionY = 197;
        this.fingerprints = [];
    }
    static accepts(template) {
        if (template.length < Iso19794p2v2005Template.MAGIC.length + 4) {
            return false;
        }
        if (!template.slice(0, Iso19794p2v2005Template.MAGIC.length).equals(Iso19794p2v2005Template.MAGIC)) {
            return false;
        }
        let offset = Iso19794p2v2005Template.MAGIC.length;
        const bytes01 = template.readUInt16BE(offset);
        if (bytes01 >= 26) {
            return false;
        }
        else if (bytes01 > 0) {
            return true;
        }
        else {
            const bytes23 = template.readUInt16BE(offset + 2);
            if (bytes23 >= 24) {
                return true;
            }
            else {
                return false;
            }
        }
    }
    static decode(template, handler) {
        if (!Iso19794p2v2005Template.accepts(template)) {
            throw new Error('This is not an ISO/IEC 19794-2:2005 off-card template.');
        }
        const t = new Iso19794p2v2005Template();
        let offset = 0;
        offset += Iso19794p2v2005Template.MAGIC.length;
        const length = template.readUInt32BE(offset);
        offset += 4;
        if (length < 24) {
            handler.handle(new Error('Total length must be at least 24 bytes.'));
        }
        if (length > Iso19794p2v2005Template.MAGIC.length + 4 + (template.length - offset)) {
            handler.handle(new Error('Total length indicates trimmed template.'));
        }
        const sensorInfo = template.readUInt16BE(offset);
        t.sensorCertified = (sensorInfo & 0x8000) !== 0;
        if ((sensorInfo & 0x7000) !== 0) {
            handler.handle(new Error('Unrecognized sensor compliance bits.'));
        }
        t.sensorId = sensorInfo & 0x0FFF;
        offset += 2;
        t.width = template.readUInt16BE(offset);
        offset += 2;
        t.height = template.readUInt16BE(offset);
        offset += 2;
        t.resolutionX = template.readUInt16BE(offset);
        offset += 2;
        t.resolutionY = template.readUInt16BE(offset);
        offset += 2;
        const fpCount = template.readUInt8(offset);
        offset += 1;
        offset += 1;
        for (let i = 0; i < fpCount; i++) {
            const { fingerprint, newOffset } = Iso19794p2v2005Fingerprint_1.Iso19794p2v2005Fingerprint.read(template, offset, t.width, t.height, handler);
            t.fingerprints.push(fingerprint);
            offset = newOffset;
        }
        if (offset !== template.length) {
            const error = new Error('Extra data at the end of the template.');
            handler.handle(error);
        }
        try {
            t.validate();
        }
        catch (error) {
            handler.handle(error);
        }
        return t;
    }
    toByteArray() {
        this.validate();
        const buffers = [];
        buffers.push(Iso19794p2v2005Template.MAGIC);
        const lengthBuffer = Buffer.alloc(4);
        lengthBuffer.writeUInt32BE(this.measure(), 0);
        buffers.push(lengthBuffer);
        const sensorBuffer = Buffer.alloc(2);
        sensorBuffer.writeUInt16BE((this.sensorCertified ? 0x8000 : 0) | this.sensorId, 0);
        buffers.push(sensorBuffer);
        const widthBuffer = Buffer.alloc(2);
        widthBuffer.writeUInt16BE(this.width, 0);
        buffers.push(widthBuffer);
        const heightBuffer = Buffer.alloc(2);
        heightBuffer.writeUInt16BE(this.height, 0);
        buffers.push(heightBuffer);
        const resXBuffer = Buffer.alloc(2);
        resXBuffer.writeUInt16BE(this.resolutionX, 0);
        buffers.push(resXBuffer);
        const resYBuffer = Buffer.alloc(2);
        resYBuffer.writeUInt16BE(this.resolutionY, 0);
        buffers.push(resYBuffer);
        buffers.push(Buffer.from([this.fingerprints.length]));
        buffers.push(Buffer.from([0x00]));
        for (const fp of this.fingerprints) {
            buffers.push(fp.write());
        }
        return Buffer.concat(buffers);
    }
    measure() {
        let length = 24;
        for (const fp of this.fingerprints) {
            length += fp.measure();
        }
        return length;
    }
    validate() {
        if (this.sensorId < 0 || this.sensorId > 0xFFF) {
            throw new Error('Sensor ID must be an unsigned 12-bit number.');
        }
        if (this.width === 0 || this.width > 0xFFFF) {
            throw new Error('Image width must be a non-zero unsigned 16-bit number.');
        }
        if (this.height === 0 || this.height > 0xFFFF) {
            throw new Error('Image height must be a non-zero unsigned 16-bit number.');
        }
        if (this.resolutionX === 0 || this.resolutionX > 0xFFFF) {
            throw new Error('Horizontal pixel density must be a non-zero unsigned 16-bit number.');
        }
        if (this.resolutionX < 99) {
            throw new Error('Horizontal pixel density must be at least 99 (DPI 250+).');
        }
        if (this.resolutionY === 0 || this.resolutionY > 0xFFFF) {
            throw new Error('Vertical pixel density must be a non-zero unsigned 16-bit number.');
        }
        if (this.resolutionY < 99) {
            throw new Error('Vertical pixel density must be at least 99 (DPI 250+).');
        }
        if (this.fingerprints.length < 0 || this.fingerprints.length > 176) {
            throw new Error('There cannot be more than 176 fingerprints.');
        }
        for (const fp of this.fingerprints) {
            fp.validate(this.width, this.height);
        }
        const seen = new Set();
        for (const fp of this.fingerprints) {
            const key = (fp.position << 16) + fp.view;
            if (seen.has(key)) {
                throw new Error('Every fingerprint must have a unique combination of finger position and view offset.');
            }
            seen.add(key);
        }
        const byPosition = new Map();
        for (const fp of this.fingerprints) {
            if (!byPosition.has(fp.position)) {
                byPosition.set(fp.position, []);
            }
            byPosition.get(fp.position).push(fp);
        }
        for (const [, fps] of byPosition) {
            for (let i = 0; i < fps.length; i++) {
                if (fps[i].view < 0 || fps[i].view >= fps.length) {
                    throw new Error('Fingerprint view numbers must be assigned contiguously, starting from zero.');
                }
            }
            const sorted = [...fps].sort((a, b) => a.view - b.view);
            for (let i = 0; i < fps.length; i++) {
                if (fps[i].view !== sorted[i].view) {
                    throw new Error('Fingerprints with the same finger position must be sorted by view number.');
                }
            }
        }
    }
}
exports.Iso19794p2v2005Template = Iso19794p2v2005Template;
Iso19794p2v2005Template.MAGIC = Buffer.from([0x46, 0x4D, 0x52, 0x00, 0x20, 0x32, 0x30, 0x00]);
//# sourceMappingURL=Iso19794p2v2005Template.js.map