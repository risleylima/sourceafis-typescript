"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MinutiaPairPool = void 0;
const MinutiaPair_1 = require("./MinutiaPair");
class MinutiaPairPool {
    constructor() {
        this.pool = [null];
        this.pooled = 0;
    }
    allocate() {
        if (this.pooled > 0) {
            this.pooled--;
            const pair = this.pool[this.pooled];
            this.pool[this.pooled] = null;
            return pair;
        }
        else {
            return new MinutiaPair_1.MinutiaPair();
        }
    }
    release(pair) {
        if (this.pooled >= this.pool.length) {
            const newPool = new Array(2 * this.pool.length).fill(null);
            this.pool.forEach((p, i) => (newPool[i] = p));
            this.pool = newPool;
        }
        pair.probe = 0;
        pair.candidate = 0;
        pair.probeRef = 0;
        pair.candidateRef = 0;
        pair.distance = 0;
        pair.supportingEdges = 0;
        this.pool[this.pooled] = pair;
        this.pooled++;
    }
}
exports.MinutiaPairPool = MinutiaPairPool;
//# sourceMappingURL=MinutiaPairPool.js.map