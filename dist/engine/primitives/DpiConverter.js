"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DpiConverter = void 0;
class DpiConverter {
    static decode(value, dpi) {
        return Math.round(value / dpi * 500);
    }
}
exports.DpiConverter = DpiConverter;
//# sourceMappingURL=DpiConverter.js.map