"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ansi378v2009Am1Template = void 0;
const Ansi378v2009Am1Fingerprint_1 = require("./Ansi378v2009Am1Fingerprint");
const common_1 = require("../../common");
class Ansi378v2009Am1Template {
    constructor() {
        this.vendorId = common_1.IbiaOrganizations.UNKNOWN;
        this.subformat = 0;
        this.sensorCertified = false;
        this.sensorId = 0;
        this.fingerprints = [];
    }
    static accepts(template) {
        if (template.length < Ansi378v2009Am1Template.MAGIC.length) {
            return false;
        }
        if (!template.slice(0, Ansi378v2009Am1Template.MAGIC.length).equals(Ansi378v2009Am1Template.MAGIC)) {
            return false;
        }
        try {
            let offset = Ansi378v2009Am1Template.MAGIC.length;
            const total = template.readUInt32BE(offset);
            offset += 4;
            const count = template.readUInt16BE(offset);
            offset += 2;
            offset += 1;
            let sum = 0;
            for (let i = 0; i < count; i++) {
                const length = template.readUInt32BE(offset);
                if (length < 34) {
                    return true;
                }
                sum += length;
                offset += length;
            }
            return total !== 15 + sum;
        }
        catch (error) {
            return true;
        }
    }
    static decode(template, handler) {
        if (!Ansi378v2009Am1Template.accepts(template)) {
            throw new Error('This is not an ANSI INCITS 378-2009Am1 template.');
        }
        const t = new Ansi378v2009Am1Template();
        let offset = 0;
        offset += Ansi378v2009Am1Template.MAGIC.length;
        const length = template.readUInt32BE(offset);
        offset += 4;
        if (length < 21) {
            handler.handle(new Error('Total length must be at least 21 bytes.'));
        }
        t.vendorId = template.readUInt16BE(offset);
        offset += 2;
        t.subformat = template.readUInt16BE(offset);
        offset += 2;
        const certification = template.readUInt8(offset);
        t.sensorCertified = (certification & 0x80) !== 0;
        if ((certification & 0x7F) !== 0) {
            handler.handle(new Error('Unrecognized sensor compliance bits.'));
        }
        offset += 1;
        t.sensorId = template.readUInt16BE(offset);
        offset += 2;
        const fpCount = template.readUInt8(offset);
        offset += 1;
        offset += 1;
        for (let i = 0; i < fpCount; i++) {
            const { fingerprint, newOffset } = Ansi378v2009Am1Fingerprint_1.Ansi378v2009Am1Fingerprint.read(template, offset, handler);
            t.fingerprints.push(fingerprint);
            offset = newOffset;
        }
        if (offset !== template.length) {
            handler.handle(new Error('Extra data at the end of the template.'));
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
        buffers.push(Ansi378v2009Am1Template.MAGIC);
        const lengthBuffer = Buffer.alloc(4);
        lengthBuffer.writeUInt32BE(this.measure(), 0);
        buffers.push(lengthBuffer);
        const vendorBuffer = Buffer.alloc(2);
        vendorBuffer.writeUInt16BE(this.vendorId, 0);
        buffers.push(vendorBuffer);
        const subformatBuffer = Buffer.alloc(2);
        subformatBuffer.writeUInt16BE(this.subformat, 0);
        buffers.push(subformatBuffer);
        buffers.push(Buffer.from([this.sensorCertified ? 0x80 : 0x00]));
        const sensorBuffer = Buffer.alloc(2);
        sensorBuffer.writeUInt16BE(this.sensorId, 0);
        buffers.push(sensorBuffer);
        buffers.push(Buffer.from([this.fingerprints.length]));
        buffers.push(Buffer.from([0x00]));
        for (const fp of this.fingerprints) {
            buffers.push(fp.write());
        }
        return Buffer.concat(buffers);
    }
    measure() {
        let length = 21;
        for (const fp of this.fingerprints) {
            length += fp.measure();
        }
        return length;
    }
    validate() {
        if (this.vendorId === 0 || this.vendorId > 0xFFFF) {
            throw new Error('Vendor ID must be a non-zero unsigned 16-bit number.');
        }
        if (this.subformat < 0 || this.subformat > 0xFFFF) {
            throw new Error('Vendor subformat must be an unsigned 16-bit number.');
        }
        if (this.sensorId < 0 || this.sensorId > 0xFFFF) {
            throw new Error('Sensor ID must be an unsigned 16-bit number.');
        }
        if (this.fingerprints.length > 255) {
            throw new Error('There cannot be more than 255 fingerprints.');
        }
        if (this.fingerprints.length === 0) {
            throw new Error('At least one fingerprint must be present in the template.');
        }
        for (const fp of this.fingerprints) {
            fp.validate();
        }
        const distinctCount = new Set(this.fingerprints.map(fp => (fp.position << 16) + fp.view)).size;
        if (this.fingerprints.length !== distinctCount) {
            throw new Error('Every fingerprint must have a unique combination of finger position and view offset.');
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
                const sorted = [...fps].sort((a, b) => a.view - b.view);
                for (let j = 0; j < fps.length; j++) {
                    if (fps[j].view !== sorted[j].view) {
                        throw new Error('Fingerprints with the same finger position must be sorted by view number.');
                    }
                }
                const firstIdx = this.fingerprints.indexOf(fps[0]);
                const lastIdx = this.fingerprints.indexOf(fps[fps.length - 1]);
                if (firstIdx + fps.length - 1 !== lastIdx) {
                    throw new Error('Fingerprints with the same finger position must be listed in the template together.');
                }
            }
        }
    }
}
exports.Ansi378v2009Am1Template = Ansi378v2009Am1Template;
Ansi378v2009Am1Template.MAGIC = Buffer.from([0x46, 0x4D, 0x52, 0x00, 0x30, 0x33, 0x35, 0x00]);
//# sourceMappingURL=Ansi378v2009Am1Template.js.map