"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RootList = void 0;
const Parameters_1 = require("../configuration/Parameters");
class RootList {
    constructor(pool) {
        this.count = 0;
        this.pairs = new Array(Parameters_1.Parameters.MAX_TRIED_ROOTS).fill(null);
        this.duplicates = new Set();
        this.pool = pool;
    }
    add(pair) {
        this.pairs[this.count] = pair;
        this.count++;
    }
    discard() {
        for (let i = 0; i < this.count; i++) {
            this.pool.release(this.pairs[i]);
            this.pairs[i] = null;
        }
        this.count = 0;
        this.duplicates.clear();
    }
}
exports.RootList = RootList;
//# sourceMappingURL=RootList.js.map