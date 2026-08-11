"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2011Minutia = void 0;
const Iso19794p2v2011MinutiaType_1 = require("./Iso19794p2v2011MinutiaType");
class Iso19794p2v2011Minutia {
    constructor() {
        this.type = Iso19794p2v2011MinutiaType_1.Iso19794p2v2011MinutiaType.OTHER;
        this.positionX = 0;
        this.positionY = 0;
        this.angle = 0;
        this.quality = 254;
    }
    static read(data, offset, _handler) {
        const minutia = new Iso19794p2v2011Minutia();
        const posXByte = data.readUInt16BE(offset);
        minutia.type = (posXByte >> 14);
        minutia.positionX = posXByte & 0x3FFF;
        offset += 2;
        minutia.positionY = data.readUInt16BE(offset);
        offset += 2;
        minutia.angle = data.readUInt8(offset);
        offset += 1;
        minutia.quality = data.readUInt8(offset);
        offset += 1;
        return { minutia, newOffset: offset };
    }
    write() {
        const buffer = Buffer.alloc(6);
        buffer.writeUInt16BE((this.type << 14) | this.positionX, 0);
        buffer.writeUInt16BE(this.positionY, 2);
        buffer.writeUInt8(this.angle, 4);
        buffer.writeUInt8(this.quality, 5);
        return buffer;
    }
    validate(width, height) {
        if (this.type === null || this.type === undefined) {
            throw new Error('Minutia type must be non-null.');
        }
        if (this.positionX < 0 || this.positionX >= width || this.positionX > 0x3FFF) {
            throw new Error('Minutia X position must be an unsigned 14-bit number less than image width.');
        }
        if (this.positionY < 0 || this.positionY >= height || this.positionY > 0x3FFF) {
            throw new Error('Minutia Y position must be an unsigned 14-bit number less than image height.');
        }
        if (this.angle < 0 || this.angle > 255) {
            throw new Error('Minutia angle must be an unsigned 8-bit number.');
        }
        if (!((this.quality >= 0 && this.quality <= 100) || this.quality === 254 || this.quality === 255)) {
            throw new Error('Minutia quality must be in range 0 through 100 or a special value 254 or 255.');
        }
    }
}
exports.Iso19794p2v2011Minutia = Iso19794p2v2011Minutia;
//# sourceMappingURL=Iso19794p2v2011Minutia.js.map