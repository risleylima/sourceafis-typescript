"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FingerprintTransparency = void 0;
class FingerprintTransparency {
    accepts(_key) {
        return true;
    }
    take(_key, _mime, _data) {
    }
    capture(_key, _data) {
    }
    close() {
    }
    static zip(_outputPath) {
        return new (class extends FingerprintTransparency {
        })();
    }
}
exports.FingerprintTransparency = FingerprintTransparency;
//# sourceMappingURL=FingerprintTransparency.js.map