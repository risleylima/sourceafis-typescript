"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p1v2011Template = void 0;
const Iso19794p1v2011Modality_1 = require("./Iso19794p1v2011Modality");
const Iso19794p1v2011Sample_1 = require("./Iso19794p1v2011Sample");
class Iso19794p1v2011Template {
    static accepts(template) {
        if (template.length < 15) {
            return false;
        }
        try {
            let offset = 0;
            for (let i = 0; i < 3; i++) {
                const magicByte = template.readUInt8(offset++);
                if (magicByte < 'A'.charCodeAt(0) || magicByte > 'Z'.charCodeAt(0)) {
                    return false;
                }
            }
            if (template.readUInt8(offset++) !== 0) {
                return false;
            }
            for (let i = 0; i < 3; i++) {
                const versionByte = template.readUInt8(offset++);
                if (versionByte < '0'.charCodeAt(0) || versionByte > '9'.charCodeAt(0)) {
                    return false;
                }
            }
            if (template.readUInt8(offset++) !== 0) {
                return false;
            }
            return true;
        }
        catch (ex) {
            return false;
        }
    }
    constructor() {
        this.modality = null;
        this.versionMajor = 3;
        this.versionMinor = 0;
        this.extra = null;
        this.samples = [];
    }
    static decode(template, handler, format) {
        if (!Iso19794p1v2011Template.accepts(template)) {
            throw new Error('This is not an ISO/IEC 19794-1:2011 biometric record.');
        }
        const t = new Iso19794p1v2011Template();
        let offset = 0;
        const magic = template.slice(offset, offset + 4);
        offset += 4;
        for (const [modality, modalityMagic] of Iso19794p1v2011Modality_1.Iso19794p1v2011ModalityMagic) {
            if (magic.equals(modalityMagic)) {
                t.modality = modality;
                break;
            }
        }
        if (t.modality === null) {
            handler.handle(new Error('Unrecognized modality-specific file signature.'));
        }
        const version = template.slice(offset, offset + 4);
        offset += 4;
        t.versionMajor = (version[0] - '0'.charCodeAt(0)) * 10 + (version[1] - '0'.charCodeAt(0));
        t.versionMinor = version[2] - '0'.charCodeAt(0);
        const length = template.readUInt32BE(offset);
        offset += 4;
        if (length < 29) {
            handler.handle(new Error('Total length must be at least 29 bytes.'));
        }
        if (length > 12 + (template.length - offset)) {
            handler.handle(new Error('Total length indicates trimmed template.'));
        }
        const count = template.readUInt16BE(offset);
        offset += 2;
        const certFlag = template.readUInt8(offset);
        offset += 1;
        if (certFlag >= 2) {
            handler.handle(new Error('Certification flag must be either 0 or 1.'));
        }
        if (!format.hasCertificates && certFlag !== 0) {
            handler.handle(new Error('Certificates cannot be present in this modality-specific format.'));
        }
        if (format.extraHeaderLength > 0) {
            t.extra = template.slice(offset, offset + format.extraHeaderLength);
            offset += format.extraHeaderLength;
        }
        for (let i = 0; i < count; i++) {
            const { sample, newOffset } = Iso19794p1v2011Sample_1.Iso19794p1v2011Sample.read(template, offset, handler, format, certFlag !== 0);
            t.samples.push(sample);
            offset = newOffset;
        }
        if (offset !== template.length) {
            handler.handle(new Error('Extra data at the end of the template.'));
        }
        try {
            t.validate(format);
        }
        catch (ex) {
            handler.handle(ex);
        }
        return t;
    }
    toByteArray(format) {
        this.validate(format);
        const buffers = [];
        if (this.modality !== null) {
            const magic = Iso19794p1v2011Modality_1.Iso19794p1v2011ModalityMagic.get(this.modality);
            if (magic) {
                buffers.push(magic);
            }
        }
        const versionBuffer = Buffer.alloc(4);
        versionBuffer.writeUInt8(Math.floor(this.versionMajor / 10) + '0'.charCodeAt(0), 0);
        versionBuffer.writeUInt8((this.versionMajor % 10) + '0'.charCodeAt(0), 1);
        versionBuffer.writeUInt8(this.versionMinor + '0'.charCodeAt(0), 2);
        versionBuffer.writeUInt8(0, 3);
        buffers.push(versionBuffer);
        const lengthBuffer = Buffer.alloc(4);
        lengthBuffer.writeUInt32BE(this.measure(format), 0);
        buffers.push(lengthBuffer);
        const countBuffer = Buffer.alloc(2);
        countBuffer.writeUInt16BE(this.samples.length, 0);
        buffers.push(countBuffer);
        buffers.push(Buffer.from([format.hasCertificates ? 1 : 0]));
        if (format.extraHeaderLength > 0 && this.extra) {
            buffers.push(this.extra);
        }
        for (const sample of this.samples) {
            buffers.push(sample.write(format));
        }
        return Buffer.concat(buffers);
    }
    measure(format) {
        let length = 15;
        length += format.extraHeaderLength;
        for (const sample of this.samples) {
            length += sample.measure(format);
        }
        return length;
    }
    validate(format) {
        if (this.modality === null) {
            throw new Error('Modality type must be non-null.');
        }
        if (this.versionMajor < 0 || this.versionMajor > 99) {
            throw new Error('Major version must be in range 0 through 99.');
        }
        if (this.versionMinor < 0 || this.versionMinor > 9) {
            throw new Error('Minor version must be in range 0 through 9.');
        }
        if (format.extraHeaderLength > 0) {
            if (!this.extra) {
                throw new Error('Extra header data must be non-null.');
            }
            if (this.extra.length !== format.extraHeaderLength) {
                throw new Error('Extra header data must have correct length.');
            }
        }
        else {
            if (this.extra !== null) {
                throw new Error('No extra header data is allowed.');
            }
        }
        if (this.samples.length > 0xFFFF) {
            throw new Error('Biometric sample count must be a 16-bit unsigned number.');
        }
        for (const sample of this.samples) {
            sample.validate(format);
        }
    }
}
exports.Iso19794p1v2011Template = Iso19794p1v2011Template;
//# sourceMappingURL=Iso19794p1v2011Template.js.map