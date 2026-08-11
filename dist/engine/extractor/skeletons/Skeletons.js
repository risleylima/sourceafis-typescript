"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Skeletons = void 0;
const TransparencySink_1 = require("../../transparency/TransparencySink");
const BinaryThinning_1 = require("./BinaryThinning");
const SkeletonTracing_1 = require("./SkeletonTracing");
const SkeletonFilters_1 = require("./SkeletonFilters");
class Skeletons {
    static create(binary, type) {
        TransparencySink_1.TransparencySink.current().log(type.prefix + 'binarized-skeleton', binary);
        const thinned = BinaryThinning_1.BinaryThinning.thin(binary, type);
        const skeleton = SkeletonTracing_1.SkeletonTracing.trace(thinned, type);
        SkeletonFilters_1.SkeletonFilters.apply(skeleton);
        return skeleton;
    }
}
exports.Skeletons = Skeletons;
//# sourceMappingURL=Skeletons.js.map