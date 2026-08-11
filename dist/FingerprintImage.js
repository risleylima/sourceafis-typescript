"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FingerprintImage = void 0;
const FingerprintImageOptions_1 = require("./FingerprintImageOptions");
const DoubleMatrix_1 = require("./engine/primitives/DoubleMatrix");
const images_1 = require("./engine/images");
class FingerprintImage {
    constructor(imageOrWidth, optionsOrHeight, pixels, options) {
        if (typeof imageOrWidth === 'number') {
            const width = imageOrWidth;
            const height = optionsOrHeight;
            if (!pixels) {
                throw new Error('Pixels buffer is required');
            }
            if (width <= 0 || height <= 0 || pixels.length !== width * height) {
                throw new RangeError('Invalid image dimensions or pixel buffer size');
            }
            const opts = options || new FingerprintImageOptions_1.FingerprintImageOptions();
            this.dpi = opts.dpiValue;
            this.matrix = new DoubleMatrix_1.DoubleMatrix(width, height);
            for (let y = 0; y < height; y++) {
                for (let x = 0; x < width; x++) {
                    this.matrix.set(x, y, 1 - pixels[y * width + x] / 255.0);
                }
            }
        }
        else {
            const image = imageOrWidth;
            const opts = optionsOrHeight || new FingerprintImageOptions_1.FingerprintImageOptions();
            if (!image) {
                throw new Error('Image buffer is required');
            }
            this.dpi = opts.dpiValue;
            const decoded = images_1.ImageDecoder.decodeAny(image);
            this.matrix = new DoubleMatrix_1.DoubleMatrix(decoded.width, decoded.height);
            for (let y = 0; y < decoded.height; ++y) {
                for (let x = 0; x < decoded.width; ++x) {
                    const pixel = decoded.pixels[y * decoded.width + x];
                    const color = (pixel & 0xff) + ((pixel >> 8) & 0xff) + ((pixel >> 16) & 0xff);
                    this.matrix.set(x, y, 1 - color * (1.0 / (3.0 * 255.0)));
                }
            }
        }
    }
    get gray() {
        return this.matrix;
    }
}
exports.FingerprintImage = FingerprintImage;
//# sourceMappingURL=FingerprintImage.js.map