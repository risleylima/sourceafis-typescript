"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntMatrix = void 0;
const IntPoint_1 = require("./IntPoint");
class IntMatrix {
    constructor(widthOrSize, height) {
        if (widthOrSize instanceof IntPoint_1.IntPoint) {
            this.width = widthOrSize.x;
            this.height = widthOrSize.y;
        }
        else {
            this.width = widthOrSize;
            this.height = height;
        }
        this.array = new Array(this.width * this.height).fill(0);
    }
    size() {
        return new IntPoint_1.IntPoint(this.width, this.height);
    }
    get(xOrAt, y) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            return this.get(xOrAt.x, xOrAt.y);
        }
        return this.array[this.offset(xOrAt, y)];
    }
    set(xOrAt, yOrValue, value) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            this.set(xOrAt.x, xOrAt.y, yOrValue);
        }
        else {
            this.array[this.offset(xOrAt, yOrValue)] = value;
        }
    }
    offset(x, y) {
        return y * this.width + x;
    }
}
exports.IntMatrix = IntMatrix;
//# sourceMappingURL=IntMatrix.js.map