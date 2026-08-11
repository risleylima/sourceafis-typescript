"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageDecoder = void 0;
class ImageDecoder {
    static get ALL() {
        if (!ImageDecoder._all) {
            const { UniversalImageDecoder } = require('./UniversalImageDecoder');
            const { WSQDecoder } = require('./WSQDecoder');
            ImageDecoder._all = [
                new UniversalImageDecoder(),
                new WSQDecoder(),
            ];
        }
        return ImageDecoder._all;
    }
    static decodeAny(image) {
        const exceptions = new Map();
        for (const decoder of ImageDecoder.ALL) {
            try {
                if (!decoder.available()) {
                    throw new Error('Image decoder is not available.');
                }
                return decoder.decode(image);
            }
            catch (ex) {
                exceptions.set(decoder, ex);
            }
        }
        const errorMessages = Array.from(exceptions.entries())
            .map(([decoder, ex]) => `${decoder.name()} = '${this.formatError(ex)}'`)
            .join(', ');
        throw new Error(`Unsupported image format [${errorMessages}].`);
    }
    static formatError(exception) {
        const ancestors = [];
        let current = exception;
        while (current) {
            ancestors.push(current);
            current = current.cause || current.originalError;
        }
        return ancestors
            .map(ex => ex.toString())
            .join(' -> ');
    }
}
exports.ImageDecoder = ImageDecoder;
ImageDecoder._all = null;
//# sourceMappingURL=ImageDecoder.js.map