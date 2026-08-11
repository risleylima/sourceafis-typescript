"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonFragmentFilter = void 0;
const Parameters_1 = require("../../configuration/Parameters");
const TransparencySink_1 = require("../../transparency/TransparencySink");
const SkeletonDotFilter_1 = require("./SkeletonDotFilter");
class SkeletonFragmentFilter {
    static apply(skeleton) {
        for (const minutia of skeleton.minutiae) {
            if (minutia.ridges.length === 1) {
                const ridge = minutia.ridges[0];
                const endMinutia = ridge.end();
                const pointsLen = Array.isArray(ridge.points) ? ridge.points.length : ridge.points.length;
                if (endMinutia &&
                    endMinutia.ridges.length === 1 &&
                    pointsLen < Parameters_1.Parameters.MIN_FRAGMENT_LENGTH) {
                    ridge.detach();
                }
            }
        }
        SkeletonDotFilter_1.SkeletonDotFilter.apply(skeleton);
        TransparencySink_1.TransparencySink.current().logSkeleton('removed-fragments', skeleton);
    }
}
exports.SkeletonFragmentFilter = SkeletonFragmentFilter;
//# sourceMappingURL=SkeletonFragmentFilter.js.map