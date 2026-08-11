"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FingerprintImageOptions = void 0;
class FingerprintImageOptions {
    constructor() {
        this._dpi = 500;
    }
    dpi(dpi) {
        if (dpi < 20 || dpi > 20000) {
            throw new Error('DPI must be between 20 and 20,000');
        }
        this._dpi = dpi;
        return this;
    }
    get dpiValue() {
        return this._dpi;
    }
}
exports.FingerprintImageOptions = FingerprintImageOptions;
//# sourceMappingURL=FingerprintImageOptions.js.map