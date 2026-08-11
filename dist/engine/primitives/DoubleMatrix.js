"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DoubleMatrix = void 0;
const IntPoint_1 = require("./IntPoint");
class DoubleMatrix {
    constructor(widthOrSize, height) {
        if (widthOrSize instanceof IntPoint_1.IntPoint) {
            this.width = widthOrSize.x;
            this.height = widthOrSize.y;
        }
        else {
            this.width = widthOrSize;
            this.height = height;
        }
        this.cells = new Float64Array(this.width * this.height);
    }
    size() {
        return new IntPoint_1.IntPoint(this.width, this.height);
    }
    get(xOrAt, y) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            return this.get(xOrAt.x, xOrAt.y);
        }
        return this.cells[this.offset(xOrAt, y)];
    }
    set(xOrAt, yOrValue, value) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            this.set(xOrAt.x, xOrAt.y, yOrValue);
        }
        else {
            this.cells[this.offset(xOrAt, yOrValue)] = value;
        }
    }
    add(xOrAt, yOrValue, value) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            this.add(xOrAt.x, xOrAt.y, yOrValue);
        }
        else {
            this.cells[this.offset(xOrAt, yOrValue)] += value;
        }
    }
    multiply(xOrAt, yOrValue, value) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            this.multiply(xOrAt.x, xOrAt.y, yOrValue);
        }
        else {
            this.cells[this.offset(xOrAt, yOrValue)] *= value;
        }
    }
    offset(x, y) {
        return y * this.width + x;
    }
}
exports.DoubleMatrix = DoubleMatrix;
//# sourceMappingURL=DoubleMatrix.js.map