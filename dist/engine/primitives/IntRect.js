"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntRect = void 0;
const IntPoint_1 = require("./IntPoint");
class IntRect {
    constructor(arg1, y, width, height) {
        if (arg1 instanceof IntPoint_1.IntPoint) {
            this.x = 0;
            this.y = 0;
            this.width = arg1.x;
            this.height = arg1.y;
        }
        else {
            this.x = arg1;
            this.y = y;
            this.width = width;
            this.height = height;
        }
    }
    static fromSize(size) {
        return new IntRect(0, 0, size.x, size.y);
    }
    static between(...args) {
        if (args.length === 4) {
            const [startX, startY, endX, endY] = args;
            return new IntRect(startX, startY, endX - startX, endY - startY);
        }
        else {
            const [start, end] = args;
            return IntRect.between(start.x, start.y, end.x, end.y);
        }
    }
    static around(...args) {
        if (args.length === 3) {
            const [x, y, radius] = args;
            return IntRect.between(x - radius, y - radius, x + radius + 1, y + radius + 1);
        }
        else {
            const [center, radius] = args;
            return IntRect.around(center.x, center.y, radius);
        }
    }
    left() {
        return this.x;
    }
    top() {
        return this.y;
    }
    right() {
        return this.x + this.width;
    }
    bottom() {
        return this.y + this.height;
    }
    area() {
        return this.width * this.height;
    }
    center() {
        return new IntPoint_1.IntPoint(Math.trunc((this.right() + this.left()) / 2), Math.trunc((this.top() + this.bottom()) / 2));
    }
    intersect(other) {
        return IntRect.between(new IntPoint_1.IntPoint(Math.max(this.left(), other.left()), Math.max(this.top(), other.top())), new IntPoint_1.IntPoint(Math.min(this.right(), other.right()), Math.min(this.bottom(), other.bottom())));
    }
    move(delta) {
        return new IntRect(this.x + delta.x, this.y + delta.y, this.width, this.height);
    }
    fields() {
        return [this.x, this.y, this.width, this.height];
    }
    equals(other) {
        return other instanceof IntRect && this.fieldsEquals(other.fields());
    }
    fieldsEquals(otherFields) {
        const thisFields = this.fields();
        return thisFields[0] === otherFields[0] &&
            thisFields[1] === otherFields[1] &&
            thisFields[2] === otherFields[2] &&
            thisFields[3] === otherFields[3];
    }
    hashCode() {
        return this.objectsHash(this.x, this.y, this.width, this.height);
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
    toString() {
        return `[${this.width},${this.height}] @ [${this.x},${this.y}]`;
    }
    *[Symbol.iterator]() {
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                yield new IntPoint_1.IntPoint(this.x + x, this.y + y);
            }
        }
    }
}
exports.IntRect = IntRect;
//# sourceMappingURL=IntRect.js.map