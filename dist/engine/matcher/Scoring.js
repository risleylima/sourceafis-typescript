"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Scoring = void 0;
const EdgeShape_1 = require("../features/EdgeShape");
const FloatAngle_1 = require("../primitives/FloatAngle");
const Parameters_1 = require("../configuration/Parameters");
class Scoring {
    static compute(probe, candidate, pairing, score) {
        const pminutiae = probe.minutiae;
        const cminutiae = candidate.minutiae;
        score.minutiaCount = pairing.count;
        score.minutiaScore = Parameters_1.Parameters.MINUTIA_SCORE * score.minutiaCount;
        score.minutiaFractionInProbe = pairing.count / pminutiae.length;
        score.minutiaFractionInCandidate = pairing.count / cminutiae.length;
        score.minutiaFraction = 0.5 * (score.minutiaFractionInProbe + score.minutiaFractionInCandidate);
        score.minutiaFractionScore = Parameters_1.Parameters.MINUTIA_FRACTION_SCORE * score.minutiaFraction;
        score.supportingEdgeSum = 0;
        score.supportedMinutiaCount = 0;
        score.minutiaTypeHits = 0;
        for (let i = 0; i < pairing.count; i++) {
            const pair = pairing.tree[i];
            score.supportingEdgeSum += pair.supportingEdges;
            if (pair.supportingEdges >= Parameters_1.Parameters.MIN_SUPPORTING_EDGES) {
                score.supportedMinutiaCount++;
            }
            if (pminutiae[pair.probe].type === cminutiae[pair.candidate].type) {
                score.minutiaTypeHits++;
            }
        }
        score.edgeCount = pairing.count + score.supportingEdgeSum;
        score.edgeScore = Parameters_1.Parameters.EDGE_SCORE * score.edgeCount;
        score.supportedMinutiaScore = Parameters_1.Parameters.SUPPORTED_MINUTIA_SCORE * score.supportedMinutiaCount;
        score.minutiaTypeScore = Parameters_1.Parameters.MINUTIA_TYPE_SCORE * score.minutiaTypeHits;
        const innerDistanceRadius = Math.round(Parameters_1.Parameters.DISTANCE_ERROR_FLATNESS * Parameters_1.Parameters.MAX_DISTANCE_ERROR);
        const innerAngleRadius = Parameters_1.Parameters.ANGLE_ERROR_FLATNESS * Parameters_1.Parameters.MAX_ANGLE_ERROR;
        score.distanceErrorSum = 0;
        score.angleErrorSum = 0;
        for (let i = 1; i < pairing.count; i++) {
            const pair = pairing.tree[i];
            const probeEdge = new EdgeShape_1.EdgeShape(pminutiae[pair.probeRef], pminutiae[pair.probe]);
            const candidateEdge = new EdgeShape_1.EdgeShape(cminutiae[pair.candidateRef], cminutiae[pair.candidate]);
            score.distanceErrorSum += Math.max(innerDistanceRadius, Math.abs(probeEdge.length - candidateEdge.length));
            score.angleErrorSum += Math.max(innerAngleRadius, FloatAngle_1.FloatAngle.distance(probeEdge.referenceAngle, candidateEdge.referenceAngle));
            score.angleErrorSum += Math.max(innerAngleRadius, FloatAngle_1.FloatAngle.distance(probeEdge.neighborAngle, candidateEdge.neighborAngle));
        }
        score.distanceAccuracyScore = 0;
        score.angleAccuracyScore = 0;
        const distanceErrorPotential = Parameters_1.Parameters.MAX_DISTANCE_ERROR * Math.max(0, pairing.count - 1);
        score.distanceAccuracySum = distanceErrorPotential - score.distanceErrorSum;
        score.distanceAccuracyScore =
            Parameters_1.Parameters.DISTANCE_ACCURACY_SCORE *
                (distanceErrorPotential > 0 ? score.distanceAccuracySum / distanceErrorPotential : 0);
        const angleErrorPotential = Parameters_1.Parameters.MAX_ANGLE_ERROR * Math.max(0, pairing.count - 1) * 2;
        score.angleAccuracySum = angleErrorPotential - score.angleErrorSum;
        score.angleAccuracyScore =
            Parameters_1.Parameters.ANGLE_ACCURACY_SCORE *
                (angleErrorPotential > 0 ? score.angleAccuracySum / angleErrorPotential : 0);
        score.totalScore =
            score.minutiaScore +
                score.minutiaFractionScore +
                score.supportedMinutiaScore +
                score.edgeScore +
                score.minutiaTypeScore +
                score.distanceAccuracyScore +
                score.angleAccuracyScore;
        score.shapedScore = Scoring.shape(score.totalScore);
    }
    static shape(raw) {
        if (raw < Parameters_1.Parameters.THRESHOLD_FMR_MAX) {
            return 0;
        }
        if (raw < Parameters_1.Parameters.THRESHOLD_FMR_2) {
            return Scoring.interpolate(raw, Parameters_1.Parameters.THRESHOLD_FMR_MAX, Parameters_1.Parameters.THRESHOLD_FMR_2, 0, 3);
        }
        if (raw < Parameters_1.Parameters.THRESHOLD_FMR_10) {
            return Scoring.interpolate(raw, Parameters_1.Parameters.THRESHOLD_FMR_2, Parameters_1.Parameters.THRESHOLD_FMR_10, 3, 7);
        }
        if (raw < Parameters_1.Parameters.THRESHOLD_FMR_100) {
            return Scoring.interpolate(raw, Parameters_1.Parameters.THRESHOLD_FMR_10, Parameters_1.Parameters.THRESHOLD_FMR_100, 10, 10);
        }
        if (raw < Parameters_1.Parameters.THRESHOLD_FMR_1000) {
            return Scoring.interpolate(raw, Parameters_1.Parameters.THRESHOLD_FMR_100, Parameters_1.Parameters.THRESHOLD_FMR_1000, 20, 10);
        }
        if (raw < Parameters_1.Parameters.THRESHOLD_FMR_10_000) {
            return Scoring.interpolate(raw, Parameters_1.Parameters.THRESHOLD_FMR_1000, Parameters_1.Parameters.THRESHOLD_FMR_10_000, 30, 10);
        }
        if (raw < Parameters_1.Parameters.THRESHOLD_FMR_100_000) {
            return Scoring.interpolate(raw, Parameters_1.Parameters.THRESHOLD_FMR_10_000, Parameters_1.Parameters.THRESHOLD_FMR_100_000, 40, 10);
        }
        return ((raw - Parameters_1.Parameters.THRESHOLD_FMR_100_000) / (Parameters_1.Parameters.THRESHOLD_FMR_100_000 - Parameters_1.Parameters.THRESHOLD_FMR_100)) * 30 + 50;
    }
    static interpolate(raw, min, max, start, length) {
        return ((raw - min) / (max - min)) * length + start;
    }
}
exports.Scoring = Scoring;
//# sourceMappingURL=Scoring.js.map