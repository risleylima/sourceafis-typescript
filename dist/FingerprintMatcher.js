"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FingerprintMatcher = void 0;
const MemoryEstimates_1 = require("./engine/primitives/MemoryEstimates");
class FingerprintMatcher {
    constructor(probe) {
        if (!probe) {
            throw new Error('Probe template cannot be null');
        }
        const EdgeHashes = require('./engine/matcher/EdgeHashes').EdgeHashes;
        const ProbeClass = require('./engine/matcher/Probe').Probe;
        const template = probe.inner;
        this.probe = new ProbeClass(template, EdgeHashes.build(template));
    }
    match(candidate) {
        if (!candidate) {
            throw new Error('Candidate template cannot be null');
        }
        const MatcherEngine = require('./engine/matcher/MatcherEngine').MatcherEngine;
        return MatcherEngine.match(this.probe, candidate.inner);
    }
    memory() {
        return MemoryEstimates_1.MemoryEstimates.object(MemoryEstimates_1.MemoryEstimates.REFERENCE, MemoryEstimates_1.MemoryEstimates.REFERENCE) +
            this.probe.memory();
    }
}
exports.FingerprintMatcher = FingerprintMatcher;
//# sourceMappingURL=FingerprintMatcher.js.map