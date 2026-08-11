"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScoringData = void 0;
class ScoringData {
    constructor() {
        this.minutiaCount = 0;
        this.minutiaScore = 0;
        this.minutiaFractionInProbe = 0;
        this.minutiaFractionInCandidate = 0;
        this.minutiaFraction = 0;
        this.minutiaFractionScore = 0;
        this.supportingEdgeSum = 0;
        this.edgeCount = 0;
        this.edgeScore = 0;
        this.supportedMinutiaCount = 0;
        this.supportedMinutiaScore = 0;
        this.minutiaTypeHits = 0;
        this.minutiaTypeScore = 0;
        this.distanceErrorSum = 0;
        this.distanceAccuracySum = 0;
        this.distanceAccuracyScore = 0;
        this.angleErrorSum = 0;
        this.angleAccuracySum = 0;
        this.angleAccuracyScore = 0;
        this.totalScore = 0;
        this.shapedScore = 0;
    }
}
exports.ScoringData = ScoringData;
//# sourceMappingURL=ScoringData.js.map