"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConsistentEdgePair = void 0;
class ConsistentEdgePair {
    constructor(pair) {
        this.probeFrom = pair.probeRef;
        this.probeTo = pair.probe;
        this.candidateFrom = pair.candidateRef;
        this.candidateTo = pair.candidate;
    }
}
exports.ConsistentEdgePair = ConsistentEdgePair;
//# sourceMappingURL=ConsistentEdgePair.js.map