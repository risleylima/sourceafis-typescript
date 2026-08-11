"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HistogramCube = void 0;
const IntPoint_1 = require("./IntPoint");
class HistogramCube {
    constructor(widthOrSize, heightOrBins, bins) {
        if (widthOrSize instanceof IntPoint_1.IntPoint) {
            this.width = widthOrSize.x;
            this.height = widthOrSize.y;
            this.bins = heightOrBins;
        }
        else {
            this.width = widthOrSize;
            this.height = heightOrBins;
            this.bins = bins;
        }
        this.counts = new Array(this.width * this.height * this.bins).fill(0);
    }
    constrain(z) {
        return Math.max(0, Math.min(this.bins - 1, z));
    }
    get(xOrAt, yOrZ, z) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            return this.get(xOrAt.x, xOrAt.y, yOrZ);
        }
        return this.counts[this.offset(xOrAt, yOrZ, z)];
    }
    sum(xOrAt, y) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            return this.sum(xOrAt.x, xOrAt.y);
        }
        let total = 0;
        for (let i = 0; i < this.bins; i++) {
            total += this.get(xOrAt, y, i);
        }
        return total;
    }
    set(xOrAt, yOrZ, zOrValue, value) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            this.set(xOrAt.x, xOrAt.y, yOrZ, zOrValue);
        }
        else {
            this.counts[this.offset(xOrAt, yOrZ, zOrValue)] = value;
        }
    }
    add(xOrAt, yOrZ, zOrValue, value) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            this.add(xOrAt.x, xOrAt.y, yOrZ, zOrValue);
        }
        else {
            this.counts[this.offset(xOrAt, yOrZ, zOrValue)] += value;
        }
    }
    increment(xOrAt, yOrZ, z) {
        if (xOrAt instanceof IntPoint_1.IntPoint) {
            this.increment(xOrAt.x, xOrAt.y, yOrZ);
        }
        else {
            this.add(xOrAt, yOrZ, z, 1);
        }
    }
    offset(x, y, z) {
        return (y * this.width + x) * this.bins + z;
    }
}
exports.HistogramCube = HistogramCube;
//# sourceMappingURL=HistogramCube.js.map