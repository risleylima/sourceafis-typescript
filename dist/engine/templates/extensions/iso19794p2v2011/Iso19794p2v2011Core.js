"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2011Core = void 0;
class Iso19794p2v2011Core {
    constructor() {
        this.positionX = 0;
        this.positionY = 0;
        this.angle = null;
    }
    static read(data, offset) {
        const core = new Iso19794p2v2011Core();
        core.positionX = data.readUInt16BE(offset);
        const hasAngle = (core.positionX & 0x4000) !== 0;
        core.positionX &= 0xFFFF - 0x4000;
        offset += 2;
        core.positionY = data.readUInt16BE(offset);
        offset += 2;
        if (hasAngle) {
            core.angle = data.readUInt8(offset);
            offset += 1;
        }
        return { core, newOffset: offset };
    }
    write() {
        const buffers = [];
        const posXBuffer = Buffer.alloc(2);
        posXBuffer.writeUInt16BE((this.angle !== null ? 0x4000 : 0) | this.positionX, 0);
        buffers.push(posXBuffer);
        const posYBuffer = Buffer.alloc(2);
        posYBuffer.writeUInt16BE(this.positionY, 0);
        buffers.push(posYBuffer);
        if (this.angle !== null) {
            buffers.push(Buffer.from([this.angle]));
        }
        return Buffer.concat(buffers);
    }
    measure() {
        return this.angle !== null ? 5 : 4;
    }
    validate(width, height) {
        if (this.positionX < 0 || this.positionX >= width || this.positionX > 0x3FFF) {
            throw new Error('Core X position must be an unsigned 14-bit number less than image width.');
        }
        if (this.positionY < 0 || this.positionY >= height || this.positionY > 0x3FFF) {
            throw new Error('Core Y position must be an unsigned 14-bit number less than image height.');
        }
        if (this.angle !== null && (this.angle < 0 || this.angle > 255)) {
            throw new Error('Core angle must be an unsigned 8-bit number.');
        }
    }
}
exports.Iso19794p2v2011Core = Iso19794p2v2011Core;
//# sourceMappingURL=Iso19794p2v2011Core.js.map