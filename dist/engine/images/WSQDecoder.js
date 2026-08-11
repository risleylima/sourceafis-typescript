"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WSQDecoder = void 0;
const ImageDecoder_1 = require("./ImageDecoder");
const DecodedImage_1 = require("./DecodedImage");
class WSQDecoder extends ImageDecoder_1.ImageDecoder {
    available() {
        try {
            require.resolve('./wsq/wsq-decoder.cjs');
            return true;
        }
        catch {
            return false;
        }
    }
    name() {
        return 'WSQDecoder';
    }
    decode(image) {
        if (image.length < 2 || image[0] !== 0xff || image[1] !== 0xa0) {
            throw new Error('Not a WSQ image.');
        }
        const { decodeWsq } = require('./wsq/wsq-decoder.cjs');
        const decoded = decodeWsq(image);
        const { width, height, pixels: gray } = decoded;
        if (!width || !height || !gray || gray.length < width * height) {
            throw new Error('Invalid WSQ decode result.');
        }
        const pixels = new Int32Array(width * height);
        for (let i = 0; i < width * height; i++) {
            const g = gray[i];
            pixels[i] = (0xff << 24) | (g << 16) | (g << 8) | g;
        }
        return new DecodedImage_1.DecodedImage(width, height, pixels);
    }
}
exports.WSQDecoder = WSQDecoder;
//# sourceMappingURL=WSQDecoder.js.map