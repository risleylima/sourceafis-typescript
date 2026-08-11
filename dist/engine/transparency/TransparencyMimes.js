"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransparencyMimes = void 0;
class TransparencyMimes {
    static suffix(mime) {
        switch (mime) {
            case 'application/cbor':
                return '.cbor';
            case 'text/plain':
                return '.txt';
            case 'application/json':
                return '.json';
            case 'application/xml':
                return '.xml';
            case 'image/jpeg':
                return '.jpeg';
            case 'image/png':
                return '.png';
            case 'image/bmp':
                return '.bmp';
            case 'image/tiff':
                return '.tiff';
            case 'image/jp2':
                return '.jp2';
            case 'image/x-wsq':
                return '.wsq';
            default:
                return '.dat';
        }
    }
}
exports.TransparencyMimes = TransparencyMimes;
//# sourceMappingURL=TransparencyMimes.js.map