"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BooleanMatrix = void 0;
const IntPoint_1 = require("./IntPoint");
class BooleanMatrix {
    constructor(widthOrSizeOrOther, height) {
        if (widthOrSizeOrOther instanceof BooleanMatrix) {
            this.width = widthOrSizeOrOther.width;
            this.height = widthOrSizeOrOther.height;
            this.cells = new Uint8Array(widthOrSizeOrOther.cells);
        }
        else if (widthOrSizeOrOther instanceof IntPoint_1.IntPoint) {
            this.width = widthOrSizeOrOther.x;
            this.height = widthOrSizeOrOther.y;
            this.cells = new Uint8Array(this.width * this.height);
        }
        else {
            this.width = widthOrSizeOrOther;
            this.height = height;
            this.cells = new Uint8Array(this.width * this.height);
        }
    }
    size() {
        return new IntPoint_1.IntPoint(this.width, this.height);
    }
    get(xOrAt, yOrFallback, fallback) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            if (typeof yOrFallback === 'boolean') {
                return this.get(xOrAt.x, xOrAt.y, yOrFallback);
            }
            return this.get(xOrAt.x, xOrAt.y);
        }
        const x = xOrAt;
        const y = yOrFallback;
        if (fallback !== undefined) {
            if (x < 0 || y < 0 || x >= this.width || y >= this.height) {
                return fallback;
            }
        }
        return this.cells[this.offset(x, y)] !== 0;
    }
    set(xOrAt, yOrValue, value) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            this.set(xOrAt.x, xOrAt.y, yOrValue);
        }
        else {
            this.cells[this.offset(xOrAt, yOrValue)] = value ? 1 : 0;
        }
    }
    invert() {
        for (let i = 0; i < this.cells.length; i++) {
            this.cells[i] = this.cells[i] ? 0 : 1;
        }
    }
    merge(other) {
        if (other.width !== this.width || other.height !== this.height) {
            throw new Error('Matrix dimensions do not match');
        }
        for (let i = 0; i < this.cells.length; i++) {
            this.cells[i] = this.cells[i] | other.cells[i];
        }
    }
    offset(x, y) {
        return y * this.width + x;
    }
}
exports.BooleanMatrix = BooleanMatrix;
//# sourceMappingURL=BooleanMatrix.js.map