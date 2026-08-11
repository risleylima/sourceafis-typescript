"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageJsDecoder = void 0;
const ImageDecoder_1 = require("./ImageDecoder");
const DecodedImage_1 = require("./DecodedImage");
class ImageJsDecoder extends ImageDecoder_1.ImageDecoder {
    available() {
        try {
            require.resolve('image-js');
            return true;
        }
        catch {
            return false;
        }
    }
    name() {
        return 'ImageJS';
    }
    decode(image) {
        try {
            const PNG = require('pngjs').PNG;
            const png = PNG.sync.read(image);
            const width = png.width;
            const height = png.height;
            const pixels = new Int32Array(width * height);
            for (let i = 0; i < width * height; i++) {
                const offset = i * 4;
                const r = png.data[offset];
                const g = png.data[offset + 1];
                const b = png.data[offset + 2];
                const a = png.data[offset + 3];
                pixels[i] = (a << 24) | (r << 16) | (g << 8) | b;
            }
            return new DecodedImage_1.DecodedImage(width, height, pixels);
        }
        catch (error) {
            throw new Error(`Unsupported image format: ${error.message || error}`);
        }
    }
}
exports.ImageJsDecoder = ImageJsDecoder;
//# sourceMappingURL=ImageJsDecoder.js.map