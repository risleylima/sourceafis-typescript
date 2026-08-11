"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Doubles = void 0;
class Doubles {
    static sq(value) {
        return value * value;
    }
    static interpolate(...args) {
        if (args.length === 3) {
            const [start, end, position] = args;
            return start + position * (end - start);
        }
        else if (args.length === 6) {
            const [bottomleft, bottomright, topleft, topright, x, y] = args;
            const left = Doubles.interpolate(topleft, bottomleft, y);
            const right = Doubles.interpolate(topright, bottomright, y);
            return Doubles.interpolate(left, right, x);
        }
        throw new Error('Invalid number of arguments');
    }
    static interpolateExponential(start, end, position) {
        return Math.pow(end / start, position) * start;
    }
}
exports.Doubles = Doubles;
//# sourceMappingURL=Doubles.js.map