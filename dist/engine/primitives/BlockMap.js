"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlockMap = void 0;
const IntPoint_1 = require("./IntPoint");
const BlockGrid_1 = require("./BlockGrid");
const Integers_1 = require("./Integers");
class BlockMap {
    constructor(width, height, maxBlockSize) {
        this.pixels = new IntPoint_1.IntPoint(width, height);
        this.primary = new BlockGrid_1.BlockGrid(new IntPoint_1.IntPoint(Integers_1.Integers.roundUpDiv(this.pixels.x, maxBlockSize), Integers_1.Integers.roundUpDiv(this.pixels.y, maxBlockSize)));
        for (let y = 0; y <= this.primary.blocks.y; y++) {
            this.primary.y[y] = Math.floor(y * this.pixels.y / this.primary.blocks.y);
        }
        for (let x = 0; x <= this.primary.blocks.x; x++) {
            this.primary.x[x] = Math.floor(x * this.pixels.x / this.primary.blocks.x);
        }
        this.secondary = new BlockGrid_1.BlockGrid(this.primary.corners);
        this.secondary.y[0] = 0;
        for (let y = 0; y < this.primary.blocks.y; y++) {
            this.secondary.y[y + 1] = this.primary.block(0, y).center().y;
        }
        this.secondary.y[this.secondary.blocks.y] = this.pixels.y;
        this.secondary.x[0] = 0;
        for (let x = 0; x < this.primary.blocks.x; x++) {
            this.secondary.x[x + 1] = this.primary.block(x, 0).center().x;
        }
        this.secondary.x[this.secondary.blocks.x] = this.pixels.x;
    }
}
exports.BlockMap = BlockMap;
//# sourceMappingURL=BlockMap.js.map