"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonTailFilter = void 0;
const Parameters_1 = require("../../configuration/Parameters");
const TransparencySink_1 = require("../../transparency/TransparencySink");
const SkeletonDotFilter_1 = require("./SkeletonDotFilter");
const SkeletonKnotFilter_1 = require("./SkeletonKnotFilter");
class SkeletonTailFilter {
    static apply(skeleton) {
        for (const minutia of skeleton.minutiae) {
            const endMinutia = minutia.ridges.length === 1 ? minutia.ridges[0].end() : null;
            if (endMinutia && endMinutia.ridges.length >= 3) {
                const pointsLen = Array.isArray(minutia.ridges[0].points)
                    ? minutia.ridges[0].points.length
                    : minutia.ridges[0].points.length;
                if (pointsLen < Parameters_1.Parameters.MIN_TAIL_LENGTH) {
                    minutia.ridges[0].detach();
                }
            }
        }
        SkeletonDotFilter_1.SkeletonDotFilter.apply(skeleton);
        SkeletonKnotFilter_1.SkeletonKnotFilter.apply(skeleton);
        TransparencySink_1.TransparencySink.current().logSkeleton('removed-tails', skeleton);
    }
}
exports.SkeletonTailFilter = SkeletonTailFilter;
//# sourceMappingURL=SkeletonTailFilter.js.map