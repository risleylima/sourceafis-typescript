"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConsistentPairingGraph = void 0;
const ConsistentMinutiaPair_1 = require("./ConsistentMinutiaPair");
const ConsistentEdgePair_1 = require("./ConsistentEdgePair");
class ConsistentPairingGraph {
    constructor(pairing) {
        this.root = new ConsistentMinutiaPair_1.ConsistentMinutiaPair(pairing.tree[0].probe, pairing.tree[0].candidate);
        this.tree = pairing.tree
            .slice(1, pairing.count)
            .filter((p) => p !== null)
            .map((p) => new ConsistentEdgePair_1.ConsistentEdgePair(p));
        this.support = pairing.supportList.map((p) => new ConsistentEdgePair_1.ConsistentEdgePair(p));
    }
}
exports.ConsistentPairingGraph = ConsistentPairingGraph;
//# sourceMappingURL=ConsistentPairingGraph.js.map