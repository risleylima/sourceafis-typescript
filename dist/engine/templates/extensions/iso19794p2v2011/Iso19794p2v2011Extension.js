"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2011Extension = void 0;
class Iso19794p2v2011Extension {
    constructor() {
        this.type = 0;
        this.data = Buffer.alloc(0);
    }
    static read(data, offset) {
        const extension = new Iso19794p2v2011Extension();
        extension.type = data.readUInt16BE(offset);
        offset += 2;
        const length = data.readUInt16BE(offset);
        offset += 2;
        if (length < 4) {
            throw new Error('Extension block must be at least 4 bytes long.');
        }
        const dataLength = length - 4;
        extension.data = data.slice(offset, offset + dataLength);
        offset += dataLength;
        return { extension, newOffset: offset };
    }
    write() {
        const buffers = [];
        const typeBuffer = Buffer.alloc(2);
        typeBuffer.writeUInt16BE(this.type, 0);
        buffers.push(typeBuffer);
        const lengthBuffer = Buffer.alloc(2);
        lengthBuffer.writeUInt16BE(this.measure(), 0);
        buffers.push(lengthBuffer);
        buffers.push(this.data);
        return Buffer.concat(buffers);
    }
    measure() {
        return this.data.length + 4;
    }
    validate() {
        if (this.type === 0 || this.type > 0xFFFF) {
            throw new Error('Extension type must be a non-zero unsigned 16-bit number.');
        }
        if ((this.type & 0xFF) === 0) {
            throw new Error('Extension type must not be in reserved range.');
        }
        if ((this.type >> 8) === 0) {
            if ((this.type & 0xFF) > 2) {
                throw new Error('Extension type must not be in reserved range.');
            }
        }
        if (!this.data) {
            throw new Error('Extension data must be non-null.');
        }
        if (this.measure() > 0xFFFF) {
            throw new Error('Extension length must be an unsigned 16-bit number.');
        }
    }
}
exports.Iso19794p2v2011Extension = Iso19794p2v2011Extension;
//# sourceMappingURL=Iso19794p2v2011Extension.js.map