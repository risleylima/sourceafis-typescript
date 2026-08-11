"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlockGrid = void 0;
const IntPoint_1 = require("./IntPoint");
const IntRect_1 = require("./IntRect");
class BlockGrid {
    constructor(widthOrSize, height) {
        if (widthOrSize instanceof IntPoint_1.IntPoint) {
            this.blocks = widthOrSize;
        }
        else {
            this.blocks = new IntPoint_1.IntPoint(widthOrSize, height);
        }
        this.corners = new IntPoint_1.IntPoint(this.blocks.x + 1, this.blocks.y + 1);
        this.x = new Int32Array(this.blocks.x + 1);
        this.y = new Int32Array(this.blocks.y + 1);
    }
    corner(atXOrAt, atY) {
        if (atXOrAt instanceof IntPoint_1.IntPoint) {
            return this.corner(atXOrAt.x, atXOrAt.y);
        }
        return new IntPoint_1.IntPoint(this.x[atXOrAt], this.y[atY]);
    }
    block(atXOrAt, atY) {
        if (atXOrAt instanceof IntPoint_1.IntPoint) {
            return this.block(atXOrAt.x, atXOrAt.y);
        }
        return IntRect_1.IntRect.between(this.corner(atXOrAt, atY), this.corner(atXOrAt + 1, atY + 1));
    }
}
exports.BlockGrid = BlockGrid;
//# sourceMappingURL=BlockGrid.js.map