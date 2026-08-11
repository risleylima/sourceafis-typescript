"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DoublePointMatrix = void 0;
const IntPoint_1 = require("./IntPoint");
const DoublePoint_1 = require("./DoublePoint");
class DoublePointMatrix {
    constructor(widthOrSize, height) {
        if (widthOrSize instanceof IntPoint_1.IntPoint) {
            this.width = widthOrSize.x;
            this.height = widthOrSize.y;
        }
        else {
            this.width = widthOrSize;
            this.height = height;
        }
        this.vectors = new Float64Array(2 * this.width * this.height);
    }
    size() {
        return new IntPoint_1.IntPoint(this.width, this.height);
    }
    get(xOrAt, y) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            return this.get(xOrAt.x, xOrAt.y);
        }
        const i = this.offset(xOrAt, y);
        return new DoublePoint_1.DoublePoint(this.vectors[i], this.vectors[i + 1]);
    }
    set(xOrAt, yOrPoint, pxOrUndefined, py) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            this.set(xOrAt.x, xOrAt.y, yOrPoint);
        }
        else if (yOrPoint instanceof DoublePoint_1.DoublePoint) {
            this.set(xOrAt, yOrPoint.x, yOrPoint.x, yOrPoint.y);
        }
        else if (pxOrUndefined instanceof DoublePoint_1.DoublePoint) {
            this.set(xOrAt, yOrPoint, pxOrUndefined.x, pxOrUndefined.y);
        }
        else {
            const i = this.offset(xOrAt, yOrPoint);
            this.vectors[i] = pxOrUndefined;
            this.vectors[i + 1] = py;
        }
    }
    add(xOrAt, yOrPoint, pxOrUndefined, py) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            this.add(xOrAt.x, xOrAt.y, yOrPoint);
        }
        else if (yOrPoint instanceof DoublePoint_1.DoublePoint) {
            this.add(xOrAt, yOrPoint.x, yOrPoint.x, yOrPoint.y);
        }
        else if (pxOrUndefined instanceof DoublePoint_1.DoublePoint) {
            this.add(xOrAt, yOrPoint, pxOrUndefined.x, pxOrUndefined.y);
        }
        else {
            const i = this.offset(xOrAt, yOrPoint);
            this.vectors[i] += pxOrUndefined;
            this.vectors[i + 1] += py;
        }
    }
    offset(x, y) {
        return 2 * (y * this.width + x);
    }
}
exports.DoublePointMatrix = DoublePointMatrix;
//# sourceMappingURL=DoublePointMatrix.js.map