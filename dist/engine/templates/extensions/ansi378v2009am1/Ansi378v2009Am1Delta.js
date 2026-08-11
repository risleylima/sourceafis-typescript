"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ansi378v2009Am1Delta = void 0;
class Ansi378v2009Am1Delta {
    constructor() {
        this.positionX = 0;
        this.positionY = 0;
        this.angles = null;
    }
    static read(data, offset, hasAngles) {
        const delta = new Ansi378v2009Am1Delta();
        delta.positionX = data.readUInt16BE(offset);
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
        const posBuffer = Buffer.alloc(4);
        posBuffer.writeUInt16BE(this.positionX, 0);
        posBuffer.writeUInt16BE(this.positionY, 2);
        buffers.push(posBuffer);
        if (this.angles !== null) {
            for (let i = 0; i < 3; i++) {
                buffers.push(Buffer.from([this.angles[i]]));
            }
        }
        return Buffer.concat(buffers);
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
                if (this.angles[i] < 0 || this.angles[i] > 179) {
                    throw new Error('Delta angle must be in range 0 through 179.');
                }
            }
        }
    }
}
exports.Ansi378v2009Am1Delta = Ansi378v2009Am1Delta;
//# sourceMappingURL=Ansi378v2009Am1Delta.js.map