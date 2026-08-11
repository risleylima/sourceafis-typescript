"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2005ZonalExtension = void 0;
const Iso19794p2v2005Extension_1 = require("./Iso19794p2v2005Extension");
class Iso19794p2v2005ZonalExtension {
    constructor() {
        this.zoneWidth = 0;
        this.zoneHeight = 0;
        this.bits = 8;
        this.quality = [];
    }
    static fromExtension(extensionData, imageWidth, imageHeight, handler) {
        const ext = new Iso19794p2v2005ZonalExtension();
        let offset = 0;
        ext.zoneWidth = extensionData.readUInt8(offset);
        offset += 1;
        ext.zoneHeight = extensionData.readUInt8(offset);
        offset += 1;
        ext.bits = extensionData.readUInt8(offset);
        offset += 1;
        const width = Math.floor((imageWidth + ext.zoneWidth - 1) / ext.zoneWidth);
        const height = Math.floor((imageHeight + ext.zoneHeight - 1) / ext.zoneHeight);
        const size = width * height;
        ext.quality = new Array(size);
        let buffered = 0;
        let buffer = 0;
        for (let i = 0; i < size; i++) {
            while (buffered < ext.bits) {
                buffer = (buffer << 8) | extensionData.readUInt8(offset);
                offset += 1;
                buffered += 8;
            }
            ext.quality[i] = buffer >> (buffered - ext.bits);
            buffered -= ext.bits;
            buffer &= (1 << buffered) - 1;
        }
        if (offset !== extensionData.length) {
            handler.handle(new Error('Extra data at the end of zonal quality extension.'));
        }
        return ext;
    }
    toExtension() {
        const extension = new Iso19794p2v2005Extension_1.Iso19794p2v2005Extension();
        extension.type = Iso19794p2v2005ZonalExtension.IDENTIFIER;
        extension.data = this.toByteArray();
        return extension;
    }
    toByteArray() {
        const buffers = [];
        buffers.push(Buffer.from([this.zoneWidth]));
        buffers.push(Buffer.from([this.zoneHeight]));
        buffers.push(Buffer.from([this.bits]));
        let length = 0;
        let packed = 0;
        for (let i = 0; i < this.quality.length; i++) {
            packed = (packed << this.bits) | this.quality[i];
            length += this.bits;
            if (length >= 8) {
                buffers.push(Buffer.from([packed >> (length - 8)]));
                length -= 8;
                packed &= (1 << length) - 1;
            }
        }
        if (length > 0) {
            buffers.push(Buffer.from([packed << (8 - length)]));
        }
        return Buffer.concat(buffers);
    }
    measure() {
        return 4 + 3 + Math.floor((this.quality.length * this.bits + 7) / 8);
    }
    validate(imageWidth, imageHeight) {
        if (this.zoneWidth === 0 || this.zoneWidth > 255) {
            throw new Error('Zonal quality cell width must be a non-zero unsigned 8-bit number.');
        }
        if (this.zoneHeight === 0 || this.zoneHeight > 255) {
            throw new Error('Zonal quality cell height must be a non-zero unsigned 8-bit number.');
        }
        if (this.bits < 1 || this.bits > 8) {
            throw new Error('Number of bits per zone in zonal quality extension must be in range 1 through 8.');
        }
        const width = Math.floor((imageWidth + this.zoneWidth - 1) / this.zoneWidth);
        const height = Math.floor((imageHeight + this.zoneHeight - 1) / this.zoneHeight);
        if (!this.quality) {
            throw new Error('Zonal quality array must be non-null.');
        }
        if (this.quality.length !== width * height) {
            throw new Error('Zonal quality array size must be derived from image and zone size.');
        }
        const maxValue = (1 << this.bits) - 1;
        for (let i = 0; i < this.quality.length; i++) {
            if (this.quality[i] < 0 || this.quality[i] > maxValue) {
                throw new Error('Zonal quality values must be unsigned numbers that fit within specified bit depth.');
            }
        }
        if (this.measure() > 0xFFFF) {
            throw new Error('Zonal quality extension size must be an unsigned 16-bit number.');
        }
    }
}
exports.Iso19794p2v2005ZonalExtension = Iso19794p2v2005ZonalExtension;
Iso19794p2v2005ZonalExtension.IDENTIFIER = 3;
//# sourceMappingURL=Iso19794p2v2005ZonalExtension.js.map