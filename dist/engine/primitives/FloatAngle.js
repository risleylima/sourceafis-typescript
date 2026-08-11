"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FloatAngle = void 0;
const DoubleAngle_1 = require("./DoubleAngle");
class FloatAngle {
    static add(start, delta) {
        const angle = start + delta;
        return angle < FloatAngle.PI2 ? angle : angle - FloatAngle.PI2;
    }
    static difference(first, second) {
        const angle = first - second;
        return angle >= 0 ? angle : angle + FloatAngle.PI2;
    }
    static distance(first, second) {
        const delta = Math.abs(first - second);
        return delta <= FloatAngle.PI ? delta : FloatAngle.PI2 - delta;
    }
    static opposite(angle) {
        return angle < FloatAngle.PI ? angle + FloatAngle.PI : angle - FloatAngle.PI;
    }
    static complementary(angle) {
        const complement = FloatAngle.PI2 - angle;
        return complement < FloatAngle.PI2 ? complement : complement - FloatAngle.PI2;
    }
    static normalized(angle) {
        return angle >= 0 && angle < FloatAngle.PI2;
    }
}
exports.FloatAngle = FloatAngle;
FloatAngle.PI2 = DoubleAngle_1.DoubleAngle.PI2;
FloatAngle.PI = Math.PI;
FloatAngle.HALF_PI = DoubleAngle_1.DoubleAngle.HALF_PI;
//# sourceMappingURL=FloatAngle.js.map