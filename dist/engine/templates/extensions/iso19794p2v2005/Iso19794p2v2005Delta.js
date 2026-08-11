"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2005Delta = void 0;
class Iso19794p2v2005Delta {
    constructor() {
        this.positionX = 0;
        this.positionY = 0;
        this.angles = null;
    }
    static read(data, offset) {
        const delta = new Iso19794p2v2005Delta();
        delta.positionX = data.readUInt16BE(offset);
        const hasAngles = (delta.positionX & 0x4000) !== 0;
        delta.positionX &= 0xFFFF - 0x4000;
        offset += 2;
        delta.positionY = data.readUInt16BE(offset);
        offset += 2;
        if (hasAngles) {
            delta.angles = [0, 0, 0];
            for (let i = 0; i < 3; i++) {
                delta.angles[i] = data.readUInt8(offset);
                offset += 1;
            }
        }
        return { delta, newOffset: offset };
    }
    write() {
        const buffers = [];
        const posXBuffer = Buffer.alloc(2);
        posXBuffer.writeUInt16BE((this.angles !== null ? 0x4000 : 0) | this.positionX, 0);
        buffers.push(posXBuffer);
        const posYBuffer = Buffer.alloc(2);
        posYBuffer.writeUInt16BE(this.positionY, 0);
        buffers.push(posYBuffer);
        if (this.angles !== null) {
            for (let i = 0; i < 3; i++) {
                buffers.push(Buffer.from([this.angles[i]]));
            }
        }
        return Buffer.concat(buffers);
    }
    measure() {
        return this.angles !== null ? 7 : 4;
    }
    validate(width, height) {
        if (this.positionX < 0 || this.positionX >= width || this.positionX > 0x3FFF) {
            throw new Error('Delta X position must be an unsigned 14-bit number less than image width.');
        }
        if (this.positionY < 0 || this.positionY >= height || this.positionY > 0x3FFF) {
            throw new Error('Delta Y position must be an unsigned 14-bit number less than image height.');
        }
        if (this.angles !== null) {
            if (this.angles.length !== 3) {
                throw new Error('Delta must have exactly 3 angles.');
            }
            for (let i = 0; i < 3; i++) {
                if (this.angles[i] < 0 || this.angles[i] > 255) {
                    throw new Error('Delta angle must be an unsigned 8-bit number.');
                }
            }
        }
    }
}
exports.Iso19794p2v2005Delta = Iso19794p2v2005Delta;
//# sourceMappingURL=Iso19794p2v2005Delta.js.map