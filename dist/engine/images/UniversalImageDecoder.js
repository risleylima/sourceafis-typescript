"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UniversalImageDecoder = void 0;
const ImageDecoder_1 = require("./ImageDecoder");
const DecodedImage_1 = require("./DecodedImage");
class UniversalImageDecoder extends ImageDecoder_1.ImageDecoder {
    available() {
        try {
            require.resolve('pngjs');
            return true;
        }
        catch {
            return false;
        }
    }
    name() {
        return 'UniversalDecoder';
    }
    decode(image) {
        try {
            return this.decodePNG(image);
        }
        catch { }
        try {
            return this.decodeJPEG(image);
        }
        catch { }
        try {
            return this.decodeBMP(image);
        }
        catch { }
        throw new Error('Unsupported image format.');
    }
    decodePNG(image) {
        const PNG = require('pngjs').PNG;
        const iend = image.indexOf(Buffer.from('IEND'));
        const data = iend >= 4 ? image.subarray(0, iend + 8) : image;
        const png = PNG.sync.read(data);
        return this.convertToDecodedImage(png.width, png.height, png.data);
    }
    decodeJPEG(image) {
        const jpeg = require('jpeg-js');
        const decoded = jpeg.decode(image, { useTArray: true });
        return this.convertToDecodedImage(decoded.width, decoded.height, decoded.data);
    }
    decodeBMP(image) {
        const bmp = require('bmp-js');
        const decoded = bmp.decode(image);
        const rgba = Buffer.alloc(decoded.width * decoded.height * 4);
        for (let i = 0; i < decoded.width * decoded.height; i++) {
            const srcOffset = i * 4;
            const dstOffset = i * 4;
            const b = decoded.data[srcOffset];
            const g = decoded.data[srcOffset + 1];
            const r = decoded.data[srcOffset + 2];
            rgba[dstOffset] = r;
            rgba[dstOffset + 1] = g;
            rgba[dstOffset + 2] = (b === 0 && r > 0) ? r : b;
            rgba[dstOffset + 3] = 255;
        }
        return this.convertToDecodedImage(decoded.width, decoded.height, rgba);
    }
    convertToDecodedImage(width, height, data) {
        const pixels = new Int32Array(width * height);
        for (let i = 0; i < width * height; i++) {
            const offset = i * 4;
            const r = data[offset];
            const g = data[offset + 1];
            const b = data[offset + 2];
            const a = data[offset + 3] !== undefined ? data[offset + 3] : 255;
            pixels[i] = (a << 24) | (r << 16) | (g << 8) | b;
        }
        return new DecodedImage_1.DecodedImage(width, height, pixels);
    }
}
exports.UniversalImageDecoder = UniversalImageDecoder;
//# sourceMappingURL=UniversalImageDecoder.js.map