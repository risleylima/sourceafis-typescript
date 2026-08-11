"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ansi378v2009Am1Core = void 0;
class Ansi378v2009Am1Core {
    constructor() {
        this.positionX = 0;
        this.positionY = 0;
        this.angle = null;
    }
    static read(data, offset, hasAngle) {
        const core = new Ansi378v2009Am1Core();
        core.positionX = data.readUInt16BE(offset);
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
        const posBuffer = Buffer.alloc(4);
        posBuffer.writeUInt16BE(this.positionX, 0);
        posBuffer.writeUInt16BE(this.positionY, 2);
        buffers.push(posBuffer);
        if (this.angle !== null) {
            buffers.push(Buffer.from([this.angle]));
        }
        return Buffer.concat(buffers);
    }
    validate(width, height) {
        if (this.positionX < 0 || this.positionX >= width || this.positionX > 0x3FFF) {
            throw new Error('Core X position must be an unsigned 14-bit number less than image width.');
        }
        if (this.positionY < 0 || this.positionY >= height || this.positionY > 0x3FFF) {
            throw new Error('Core Y position must be an unsigned 14-bit number less than image height.');
        }
        if (this.angle !== null && (this.angle < 0 || this.angle > 179)) {
            throw new Error('Core angle must be in range 0 through 179.');
        }
    }
}
exports.Ansi378v2009Am1Core = Ansi378v2009Am1Core;
//# sourceMappingURL=Ansi378v2009Am1Core.js.map