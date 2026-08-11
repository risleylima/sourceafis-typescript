"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidateAnsi = void 0;
class ValidateAnsi {
    static angle(value, message) {
        if (value < 0 || value > 179) {
            throw new Error(message);
        }
    }
    static quality(value, message) {
        if (!((value >= 0 && value <= 100) || value === 254 || value === 255)) {
            throw new Error(message);
        }
    }
}
exports.ValidateAnsi = ValidateAnsi;
//# sourceMappingURL=ValidateAnsi.js.map