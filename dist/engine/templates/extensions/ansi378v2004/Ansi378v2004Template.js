"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ansi378v2004Template = void 0;
const Ansi378v2004Fingerprint_1 = require("./Ansi378v2004Fingerprint");
const common_1 = require("../../common");
class Ansi378v2004Template {
    constructor() {
        this.vendorId = common_1.IbiaOrganizations.UNKNOWN;
        this.subformat = 0;
        this.sensorCertified = false;
        this.sensorId = 0;
        this.width = 0;
        this.height = 0;
        this.resolutionX = 197;
        this.resolutionY = 197;
        this.fingerprints = [];
    }
    static accepts(template) {
        if (template.length < Ansi378v2004Template.MAGIC.length + 4) {
            return false;
        }
        if (!template.slice(0, Ansi378v2004Template.MAGIC.length).equals(Ansi378v2004Template.MAGIC)) {
            return false;
        }
        let offset = Ansi378v2004Template.MAGIC.length;
        const bytes01 = template.readUInt16BE(offset);
        if (bytes01 >= 26) {
            return true;
        }
        else if (bytes01 > 0) {
            return false;
        }
        else {
            const bytes23 = template.readUInt16BE(offset + 2);
            if (bytes23 >= 24) {
                return false;
            }
            else {
                return true;
            }
        }
    }
    static decode(template, handler) {
        if (!Ansi378v2004Template.accepts(template)) {
            throw new Error('This is not an ANSI INCITS 378-2004 template.');
        }
        const t = new Ansi378v2004Template();
        let offset = 0;
        offset += Ansi378v2004Template.MAGIC.length;
        offset = Ansi378v2004Template.skipLength(template, offset, handler);
        t.vendorId = template.readUInt16BE(offset);
        offset += 2;
        t.subformat = template.readUInt16BE(offset);
        offset += 2;
        let sensorInfo = template.readUInt16BE(offset);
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
            const { fingerprint, newOffset } = Ansi378v2004Fingerprint_1.Ansi378v2004Fingerprint.read(template, offset, handler);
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
    static skipLength(template, offset, handler) {
        const available = template.length - offset;
        let length = template.readUInt16BE(offset);
        offset += 2;
        if (length === 0) {
            length = (template.readUInt16BE(offset) << 16) | template.readUInt16BE(offset + 2);
            offset += 4;
            if (length < 0x10000) {
                handler.handle(new Error('Not strictly compliant template: 6-byte length field should have value of at least 0x10000.'));
            }
        }
        if (length < 26) {
            handler.handle(new Error('Total length must be at least 26 bytes.'));
        }
        if (length > Ansi378v2004Template.MAGIC.length + available) {
            handler.handle(new Error('Total length indicates trimmed template.'));
        }
        return offset;
    }
    toByteArray() {
        this.validate();
        const buffers = [];
        buffers.push(Ansi378v2004Template.MAGIC);
        const length = this.measure();
        if (length < 0x10000) {
            const lengthBuffer = Buffer.alloc(2);
            lengthBuffer.writeUInt16BE(length, 0);
            buffers.push(lengthBuffer);
        }
        else {
            buffers.push(Buffer.from([0x00, 0x00]));
            const lengthBuffer = Buffer.alloc(4);
            lengthBuffer.writeUInt32BE(length, 0);
            buffers.push(lengthBuffer);
        }
        const vendorBuffer = Buffer.alloc(2);
        vendorBuffer.writeUInt16BE(this.vendorId, 0);
        buffers.push(vendorBuffer);
        const subformatBuffer = Buffer.alloc(2);
        subformatBuffer.writeUInt16BE(this.subformat, 0);
        buffers.push(subformatBuffer);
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
        let length = 26;
        for (const fp of this.fingerprints) {
            length += fp.measure();
        }
        return length < 0x10000 ? length : length + 4;
    }
    validate() {
        if (this.vendorId === 0 || this.vendorId > 0xFFFF) {
            throw new Error('Vendor ID must be a non-zero unsigned 16-bit number.');
        }
        if (this.subformat < 0 || this.subformat > 0xFFFF) {
            throw new Error('Vendor subformat must be an unsigned 16-bit number.');
        }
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
        if (this.resolutionY === 0 || this.resolutionY > 0xFFFF) {
            throw new Error('Vertical pixel density must be a non-zero unsigned 16-bit number.');
        }
        if (this.fingerprints.length > 255) {
            throw new Error('There cannot be more than 255 fingerprints.');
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
exports.Ansi378v2004Template = Ansi378v2004Template;
Ansi378v2004Template.MAGIC = Buffer.from([0x46, 0x4D, 0x52, 0x00, 0x30, 0x32, 0x30, 0x00]);
//# sourceMappingURL=Ansi378v2004Template.js.map