"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DoublePoint = void 0;
const IntPoint_1 = require("./IntPoint");
class DoublePoint {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
    add(other) {
        return new DoublePoint(this.x + other.x, this.y + other.y);
    }
    negate() {
        return new DoublePoint(-this.x, -this.y);
    }
    multiply(factor) {
        return new DoublePoint(factor * this.x, factor * this.y);
    }
    round() {
        return new IntPoint_1.IntPoint(Math.round(this.x), Math.round(this.y));
    }
}
exports.DoublePoint = DoublePoint;
DoublePoint.ZERO = new DoublePoint(0, 0);
//# sourceMappingURL=DoublePoint.js.map