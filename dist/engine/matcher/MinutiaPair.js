"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MinutiaPair = void 0;
class MinutiaPair {
    constructor() {
        this.probe = 0;
        this.candidate = 0;
        this.probeRef = 0;
        this.candidateRef = 0;
        this.distance = 0;
        this.supportingEdges = 0;
    }
    toString() {
        return `${this.probe}<->${this.candidate} @ ${this.probeRef}<->${this.candidateRef} #${this.supportingEdges}`;
    }
}
exports.MinutiaPair = MinutiaPair;
//# sourceMappingURL=MinutiaPair.js.map