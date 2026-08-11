"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonGapFilter = void 0;
const SkeletonRidge_1 = require("../../features/SkeletonRidge");
const DoubleAngle_1 = require("../../primitives/DoubleAngle");
const Integers_1 = require("../../primitives/Integers");
const Parameters_1 = require("../../configuration/Parameters");
const TransparencySink_1 = require("../../transparency/TransparencySink");
const SkeletonGap_1 = require("./SkeletonGap");
const SkeletonKnotFilter_1 = require("./SkeletonKnotFilter");
class SkeletonGapFilter {
    static addGapRidge(shadow, gap, line) {
        const ridge = new SkeletonRidge_1.SkeletonRidge();
        for (const point of line) {
            ridge.points.push(point);
        }
        ridge.start(gap.end1);
        ridge.end(gap.end2);
        for (const point of line) {
            shadow.set(point, true);
        }
    }
    static isRidgeOverlapping(line, shadow) {
        for (let i = Parameters_1.Parameters.TOLERATED_GAP_OVERLAP; i < line.length - Parameters_1.Parameters.TOLERATED_GAP_OVERLAP; i++) {
            if (shadow.get(line[i])) {
                return true;
            }
        }
        return false;
    }
    static angleSampleForGapRemoval(minutia) {
        const ridge = minutia.ridges[0];
        const pointsLen = Array.isArray(ridge.points) ? ridge.points.length : ridge.points.length;
        if (Parameters_1.Parameters.GAP_ANGLE_OFFSET < pointsLen) {
            return Array.isArray(ridge.points)
                ? ridge.points[Parameters_1.Parameters.GAP_ANGLE_OFFSET]
                : ridge.points.get(Parameters_1.Parameters.GAP_ANGLE_OFFSET);
        }
        else {
            return ridge.end().position;
        }
    }
    static isWithinGapLimits(end1, end2) {
        const distanceSq = end1.position.minus(end2.position).lengthSq();
        if (distanceSq <= Integers_1.Integers.sq(Parameters_1.Parameters.MAX_RUPTURE_SIZE)) {
            return true;
        }
        if (distanceSq > Integers_1.Integers.sq(Parameters_1.Parameters.MAX_GAP_SIZE)) {
            return false;
        }
        const gapDirection = DoubleAngle_1.DoubleAngle.atan(end1.position, end2.position);
        const direction1 = DoubleAngle_1.DoubleAngle.atan(end1.position, SkeletonGapFilter.angleSampleForGapRemoval(end1));
        if (DoubleAngle_1.DoubleAngle.distance(direction1, DoubleAngle_1.DoubleAngle.opposite(gapDirection)) >
            Parameters_1.Parameters.MAX_GAP_ANGLE) {
            return false;
        }
        const direction2 = DoubleAngle_1.DoubleAngle.atan(end2.position, SkeletonGapFilter.angleSampleForGapRemoval(end2));
        if (DoubleAngle_1.DoubleAngle.distance(direction2, gapDirection) > Parameters_1.Parameters.MAX_GAP_ANGLE) {
            return false;
        }
        return true;
    }
    static apply(skeleton) {
        const queue = [];
        for (const end1 of skeleton.minutiae) {
            if (end1.ridges.length === 1 &&
                end1.ridges[0].points.length >= Parameters_1.Parameters.SHORTEST_JOINED_ENDING) {
                for (const end2 of skeleton.minutiae) {
                    const pointsLen = Array.isArray(end2.ridges[0].points) ? end2.ridges[0].points.length : end2.ridges[0].points.length;
                    if (end2 !== end1 &&
                        end2.ridges.length === 1 &&
                        end1.ridges[0].end() !== end2 &&
                        pointsLen >= Parameters_1.Parameters.SHORTEST_JOINED_ENDING &&
                        SkeletonGapFilter.isWithinGapLimits(end1, end2)) {
                        const gap = new SkeletonGap_1.SkeletonGap();
                        gap.distance = end1.position.minus(end2.position).lengthSq();
                        gap.end1 = end1;
                        gap.end2 = end2;
                        queue.push(gap);
                    }
                }
            }
        }
        queue.sort((a, b) => a.compareTo(b));
        const shadow = skeleton.shadow();
        while (queue.length > 0) {
            const gap = queue.shift();
            if (gap.end1.ridges.length === 1 && gap.end2.ridges.length === 1) {
                const line = gap.end1.position.lineTo(gap.end2.position);
                if (!SkeletonGapFilter.isRidgeOverlapping(line, shadow)) {
                    SkeletonGapFilter.addGapRidge(shadow, gap, line);
                }
            }
        }
        SkeletonKnotFilter_1.SkeletonKnotFilter.apply(skeleton);
        TransparencySink_1.TransparencySink.current().logSkeleton('removed-gaps', skeleton);
    }
}
exports.SkeletonGapFilter = SkeletonGapFilter;
//# sourceMappingURL=SkeletonGapFilter.js.map