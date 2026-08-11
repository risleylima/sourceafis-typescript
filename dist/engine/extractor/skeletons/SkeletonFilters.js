"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonFilters = void 0;
const TransparencySink_1 = require("../../transparency/TransparencySink");
const SkeletonDotFilter_1 = require("./SkeletonDotFilter");
const SkeletonPoreFilter_1 = require("./SkeletonPoreFilter");
const SkeletonGapFilter_1 = require("./SkeletonGapFilter");
const SkeletonTailFilter_1 = require("./SkeletonTailFilter");
const SkeletonFragmentFilter_1 = require("./SkeletonFragmentFilter");
class SkeletonFilters {
    static apply(skeleton) {
        SkeletonDotFilter_1.SkeletonDotFilter.apply(skeleton);
        TransparencySink_1.TransparencySink.current().logSkeleton('removed-dots', skeleton);
        SkeletonPoreFilter_1.SkeletonPoreFilter.apply(skeleton);
        SkeletonGapFilter_1.SkeletonGapFilter.apply(skeleton);
        SkeletonTailFilter_1.SkeletonTailFilter.apply(skeleton);
        SkeletonFragmentFilter_1.SkeletonFragmentFilter.apply(skeleton);
    }
}
exports.SkeletonFilters = SkeletonFilters;
//# sourceMappingURL=SkeletonFilters.js.map