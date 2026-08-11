"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SharpImageDecoder = void 0;
const ImageDecoder_1 = require("./ImageDecoder");
const DecodedImage_1 = require("./DecodedImage");
class SharpImageDecoder extends ImageDecoder_1.ImageDecoder {
    available() {
        try {
            require.resolve('sharp');
            return true;
        }
        catch {
            return false;
        }
    }
    name() {
        return 'Sharp';
    }
    decode(image) {
        try {
            const sharp = require('sharp');
            const deasync = require('deasync');
            let result = null;
            let error = null;
            let done = false;
            const sharpInstance = sharp(image);
            Promise.all([
                sharpInstance.metadata(),
                sharpInstance.ensureAlpha().raw().toBuffer()
            ])
                .then(([metadata, buffer]) => {
                const width = metadata.width;
                const height = metadata.height;
                const pixels = new Int32Array(width * height);
                for (let i = 0; i < width * height; i++) {
                    const offset = i * 4;
                    const r = buffer[offset];
                    const g = buffer[offset + 1];
                    const b = buffer[offset + 2];
                    const a = buffer[offset + 3];
                    pixels[i] = (a << 24) | (r << 16) | (g << 8) | b;
                }
                result = new DecodedImage_1.DecodedImage(width, height, pixels);
                done = true;
            })
                .catch((err) => {
                error = err;
                done = true;
            });
            while (!done) {
                deasync.runLoopOnce();
            }
            if (error) {
                throw new Error(`Unsupported image format: ${error.message}`);
            }
            if (!result) {
                throw new Error('Unsupported image format.');
            }
            return result;
        }
        catch (error) {
            throw new Error(`Failed to decode image with Sharp: ${error.message}`);
        }
    }
}
exports.SharpImageDecoder = SharpImageDecoder;
//# sourceMappingURL=SharpImageDecoder.js.map