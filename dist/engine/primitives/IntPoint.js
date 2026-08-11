"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntPoint = void 0;
const Integers_1 = require("./Integers");
class IntPoint {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
    area() {
        return this.x * this.y;
    }
    lengthSq() {
        return Integers_1.Integers.sq(this.x) + Integers_1.Integers.sq(this.y);
    }
    contains(other) {
        return other.x >= 0 && other.y >= 0 && other.x < this.x && other.y < this.y;
    }
    plus(other) {
        return new IntPoint(this.x + other.x, this.y + other.y);
    }
    minus(other) {
        return new IntPoint(this.x - other.x, this.y - other.y);
    }
    negate() {
        return new IntPoint(-this.x, -this.y);
    }
    toDouble() {
        const { DoublePoint } = require('./DoublePoint');
        return new DoublePoint(this.x, this.y);
    }
    lineTo(to) {
        const relative = to.minus(this);
        let result;
        if (Math.abs(relative.x) >= Math.abs(relative.y)) {
            result = new Array(Math.abs(relative.x) + 1);
            if (relative.x > 0) {
                for (let i = 0; i <= relative.x; i++) {
                    result[i] = new IntPoint(this.x + i, this.y + Math.round(i * (relative.y / relative.x)));
                }
            }
            else if (relative.x < 0) {
                for (let i = 0; i <= -relative.x; i++) {
                    result[i] = new IntPoint(this.x - i, this.y - Math.round(i * (relative.y / relative.x)));
                }
            }
            else {
                result[0] = this;
            }
        }
        else {
            result = new Array(Math.abs(relative.y) + 1);
            if (relative.y > 0) {
                for (let i = 0; i <= relative.y; i++) {
                    result[i] = new IntPoint(this.x + Math.round(i * (relative.x / relative.y)), this.y + i);
                }
            }
            else if (relative.y < 0) {
                for (let i = 0; i <= -relative.y; i++) {
                    result[i] = new IntPoint(this.x - Math.round(i * (relative.x / relative.y)), this.y - i);
                }
            }
            else {
                result[0] = this;
            }
        }
        return result;
    }
    fields() {
        return [this.x, this.y];
    }
    equals(other) {
        return other instanceof IntPoint && this.fieldsEquals(other.fields());
    }
    fieldsEquals(otherFields) {
        const thisFields = this.fields();
        return thisFields[0] === otherFields[0] && thisFields[1] === otherFields[1];
    }
    hashCode() {
        return this.objectsHash(this.x, this.y);
    }
    objectsHash(...objects) {
        let result = 1;
        for (const element of objects) {
            result = 31 * result + (element === null ? 0 : this.objectHashCode(element));
        }
        return result;
    }
    objectHashCode(obj) {
        if (obj === null)
            return 0;
        if (typeof obj === 'number') {
            return Math.floor(obj);
        }
        if (typeof obj === 'string') {
            let hash = 0;
            for (let i = 0; i < obj.length; i++) {
                hash = ((hash << 5) - hash + obj.charCodeAt(i)) & 0xffffffff;
            }
            return hash;
        }
        if (typeof obj === 'object' && 'hashCode' in obj) {
            return obj.hashCode();
        }
        return 0;
    }
    compareTo(other) {
        const resultY = this.compareNumbers(this.y, other.y);
        if (resultY !== 0)
            return resultY;
        return this.compareNumbers(this.x, other.x);
    }
    compareNumbers(a, b) {
        return a === b ? 0 : (a > b ? 1 : -1);
    }
    toString() {
        return `[${this.x},${this.y}]`;
    }
    *[Symbol.iterator]() {
        for (let y = 0; y < this.y; y++) {
            for (let x = 0; x < this.x; x++) {
                yield new IntPoint(x, y);
            }
        }
    }
}
exports.IntPoint = IntPoint;
IntPoint.ZERO = new IntPoint(0, 0);
IntPoint.EDGE_NEIGHBORS = [
    new IntPoint(0, -1),
    new IntPoint(-1, 0),
    new IntPoint(1, 0),
    new IntPoint(0, 1)
];
IntPoint.CORNER_NEIGHBORS = [
    new IntPoint(-1, -1),
    new IntPoint(0, -1),
    new IntPoint(1, -1),
    new IntPoint(-1, 0),
    new IntPoint(1, 0),
    new IntPoint(-1, 1),
    new IntPoint(0, 1),
    new IntPoint(1, 1)
];
//# sourceMappingURL=IntPoint.js.map