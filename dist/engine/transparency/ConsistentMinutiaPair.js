"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConsistentMinutiaPair = void 0;
class ConsistentMinutiaPair {
    constructor(probe, candidate) {
        this.probe = probe;
        this.candidate = candidate;
    }
    static roots(count, roots) {
        return roots
            .slice(0, count)
            .filter((p) => p !== null)
            .map((p) => new ConsistentMinutiaPair(p.probe, p.candidate));
    }
}
exports.ConsistentMinutiaPair = ConsistentMinutiaPair;
//# sourceMappingURL=ConsistentMinutiaPair.js.map