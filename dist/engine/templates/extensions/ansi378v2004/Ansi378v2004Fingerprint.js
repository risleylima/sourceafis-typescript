"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ansi378v2004Fingerprint = void 0;
const Ansi378v2004Position_1 = require("./Ansi378v2004Position");
const Ansi378v2004ScanType_1 = require("./Ansi378v2004ScanType");
const Ansi378v2004Minutia_1 = require("./Ansi378v2004Minutia");
const Ansi378v2004Extension_1 = require("./Ansi378v2004Extension");
const Ansi378v2004CountExtension_1 = require("./Ansi378v2004CountExtension");
const Ansi378v2004CoreDeltaExtension_1 = require("./Ansi378v2004CoreDeltaExtension");
class Ansi378v2004Fingerprint {
    constructor() {
        this.position = Ansi378v2004Position_1.Ansi378v2004Position.UNKNOWN;
        this.view = 0;
        this.scanType = Ansi378v2004ScanType_1.Ansi378v2004ScanType.LIVE_PLAIN;
        this.quality = 100;
        this.minutiae = [];
        this.counts = null;
        this.coredelta = null;
        this.extensions = [];
    }
    static read(data, offset, handler) {
        const fp = new Ansi378v2004Fingerprint();
        const positionCode = data.readUInt8(offset);
        fp.position = positionCode;
        offset += 1;
        const offsetAndType = data.readUInt8(offset);
        fp.view = offsetAndType >> 4;
        const scanTypeCode = offsetAndType & 0x0F;
        fp.scanType = scanTypeCode;
        offset += 1;
        fp.quality = data.readUInt8(offset);
        offset += 1;
        const minutiaeCount = data.readUInt8(offset);
        offset += 1;
        for (let i = 0; i < minutiaeCount; i++) {
            const { minutia, newOffset } = Ansi378v2004Minutia_1.Ansi378v2004Minutia.read(data, offset, handler);
            fp.minutiae.push(minutia);
            offset = newOffset;
        }
        const totalBytes = data.readUInt16BE(offset);
        offset += 2;
        let readBytes = 0;
        while (readBytes < totalBytes) {
            const { extension, newOffset } = Ansi378v2004Extension_1.Ansi378v2004Extension.read(data, offset);
            if (extension.type === Ansi378v2004CountExtension_1.Ansi378v2004CountExtension.IDENTIFIER) {
                try {
                    fp.counts = Ansi378v2004CountExtension_1.Ansi378v2004CountExtension.fromExtension(extension.data, handler);
                }
                catch (error) {
                    handler.handle(error);
                    fp.extensions.push(extension);
                }
            }
            else if (extension.type === Ansi378v2004CoreDeltaExtension_1.Ansi378v2004CoreDeltaExtension.IDENTIFIER) {
                try {
                    fp.coredelta = Ansi378v2004CoreDeltaExtension_1.Ansi378v2004CoreDeltaExtension.fromExtension(extension.data, handler);
                }
                catch (error) {
                    handler.handle(error);
                    fp.extensions.push(extension);
                }
            }
            else {
                fp.extensions.push(extension);
            }
            readBytes += extension.measure();
            offset = newOffset;
        }
        if (readBytes !== totalBytes) {
            const error = new Error("Total length of extension data doesn't match the sum of extension block lengths.");
            handler.handle(error);
        }
        return { fingerprint: fp, newOffset: offset };
    }
    write() {
        const buffers = [];
        buffers.push(Buffer.from([this.position]));
        buffers.push(Buffer.from([(this.view << 4) | this.scanType]));
        buffers.push(Buffer.from([this.quality]));
        buffers.push(Buffer.from([this.minutiae.length]));
        for (const minutia of this.minutiae) {
            buffers.push(minutia.write());
        }
        const extBytes = this.extensionBytes();
        const extBytesBuffer = Buffer.alloc(2);
        extBytesBuffer.writeUInt16BE(extBytes, 0);
        buffers.push(extBytesBuffer);
        if (this.counts) {
            buffers.push(this.counts.toExtension().write());
        }
        if (this.coredelta) {
            buffers.push(this.coredelta.toExtension().write());
        }
        for (const extension of this.extensions) {
            buffers.push(extension.write());
        }
        return Buffer.concat(buffers);
    }
    measure() {
        let length = 6;
        length += 6 * this.minutiae.length;
        length += this.extensionBytes();
        return length;
    }
    validate(width, height) {
        if (this.position === null || this.position === undefined) {
            throw new Error('Finger position must be non-null (even if unknown).');
        }
        if (this.view < 0 || this.view > 15) {
            throw new Error('View offset must be an unsigned 4-bit number.');
        }
        if (this.scanType === null || this.scanType === undefined) {
            throw new Error('Scan type must be non-null.');
        }
        if (this.quality < 0 || this.quality > 100) {
            throw new Error('Fingerprint quality must be in range 0 through 100.');
        }
        if (this.minutiae.length > 255) {
            throw new Error('There cannot be more than 255 minutiae.');
        }
        for (const minutia of this.minutiae) {
            minutia.validate(width, height);
        }
        if (this.counts) {
            this.counts.validate(this.minutiae.length);
        }
        if (this.coredelta) {
            this.coredelta.validate(width, height);
        }
        for (const extension of this.extensions) {
            extension.validate();
        }
        if (this.extensionBytes() > 0xFFFF) {
            throw new Error('Total size of all extension blocks must a 16-bit number.');
        }
        if (this.coredelta && this.coredelta.cores.length === 0) {
            throw new Error('Not strictly compliant template. Core count is zero.');
        }
    }
    extensionBytes() {
        let bytes = 0;
        for (const extension of this.extensions) {
            bytes += extension.measure();
        }
        if (this.counts) {
            bytes += this.counts.measure();
        }
        if (this.coredelta) {
            bytes += this.coredelta.measure();
        }
        return bytes;
    }
}
exports.Ansi378v2004Fingerprint = Ansi378v2004Fingerprint;
//# sourceMappingURL=Ansi378v2004Fingerprint.js.map