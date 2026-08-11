"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PairingGraph = void 0;
class PairingGraph {
    constructor(pool) {
        this.count = 0;
        this.tree = [null];
        this.byProbe = [null];
        this.byCandidate = [null];
        this.supportList = [];
        this.supportEnabled = false;
        this.pool = pool;
    }
    reserveProbe(probe) {
        const capacity = probe.template.minutiae.length;
        if (capacity > this.tree.length) {
            this.tree = new Array(capacity).fill(null);
            this.byProbe = new Array(capacity).fill(null);
        }
    }
    reserveCandidate(candidate) {
        const capacity = candidate.minutiae.length;
        if (this.byCandidate.length < capacity) {
            this.byCandidate = new Array(capacity).fill(null);
        }
    }
    addPair(pair) {
        this.tree[this.count] = pair;
        this.byProbe[pair.probe] = pair;
        this.byCandidate[pair.candidate] = pair;
        this.count++;
    }
    supportPair(pair) {
        if (this.byProbe[pair.probe] !== null &&
            this.byProbe[pair.probe].candidate === pair.candidate) {
            this.byProbe[pair.probe].supportingEdges++;
            this.byProbe[pair.probeRef].supportingEdges++;
            if (this.supportEnabled) {
                this.supportList.push(pair);
            }
            else {
                this.pool.release(pair);
            }
        }
        else {
            this.pool.release(pair);
        }
    }
    clear() {
        for (let i = 0; i < this.count; i++) {
            this.byProbe[this.tree[i].probe] = null;
            this.byCandidate[this.tree[i].candidate] = null;
            if (i > 0) {
                this.pool.release(this.tree[i]);
            }
            else {
                this.tree[0].supportingEdges = 0;
            }
            this.tree[i] = null;
        }
        this.count = 0;
        if (this.supportEnabled) {
            for (const pair of this.supportList) {
                this.pool.release(pair);
            }
            this.supportList.length = 0;
        }
    }
}
exports.PairingGraph = PairingGraph;
//# sourceMappingURL=PairingGraph.js.map