"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DoubleAngle = void 0;
const DoublePoint_1 = require("./DoublePoint");
const IntPoint_1 = require("./IntPoint");
class DoubleAngle {
    static toVector(angle) {
        return new DoublePoint_1.DoublePoint(Math.cos(angle), Math.sin(angle));
    }
    static atan(...args) {
        if (args.length === 1) {
            const vector = args[0];
            if (vector instanceof IntPoint_1.IntPoint) {
                return DoubleAngle.atan(vector.toDouble());
            }
            const angle = Math.atan2(vector.y, vector.x);
            return angle >= 0 ? angle : angle + DoubleAngle.PI2;
        }
        else {
            const [center, point] = args;
            return DoubleAngle.atan(point.minus(center));
        }
    }
    static toOrientation(angle) {
        return angle < Math.PI ? 2 * angle : 2 * (angle - Math.PI);
    }
    static fromOrientation(angle) {
        return 0.5 * angle;
    }
    static add(start, delta) {
        const angle = start + delta;
        return angle < DoubleAngle.PI2 ? angle : angle - DoubleAngle.PI2;
    }
    static bucketCenter(bucket, resolution) {
        return DoubleAngle.PI2 * (2 * bucket + 1) / (2 * resolution);
    }
    static quantize(angle, resolution) {
        const result = Math.floor(angle * DoubleAngle.INV_PI2 * resolution);
        if (result < 0) {
            return 0;
        }
        else if (result >= resolution) {
            return resolution - 1;
        }
        else {
            return result;
        }
    }
    static opposite(angle) {
        return angle < Math.PI ? angle + Math.PI : angle - Math.PI;
    }
    static distance(first, second) {
        const delta = Math.abs(first - second);
        return delta <= Math.PI ? delta : DoubleAngle.PI2 - delta;
    }
    static difference(first, second) {
        const angle = first - second;
        return angle >= 0 ? angle : angle + DoubleAngle.PI2;
    }
    static complementary(angle) {
        const complement = DoubleAngle.PI2 - angle;
        return complement < DoubleAngle.PI2 ? complement : complement - DoubleAngle.PI2;
    }
    static normalized(angle) {
        return angle >= 0 && angle < DoubleAngle.PI2;
    }
}
exports.DoubleAngle = DoubleAngle;
DoubleAngle.PI2 = 2 * Math.PI;
DoubleAngle.INV_PI2 = 1.0 / DoubleAngle.PI2;
DoubleAngle.HALF_PI = 0.5 * Math.PI;
//# sourceMappingURL=DoubleAngle.js.map