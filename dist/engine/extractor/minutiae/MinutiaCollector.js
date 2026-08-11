"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MinutiaCollector = void 0;
const FeatureMinutia_1 = require("../../features/FeatureMinutia");
const MinutiaType_1 = require("../../features/MinutiaType");
class MinutiaCollector {
    static collectFromSkeleton(minutiae, skeleton, type) {
        for (const sminutia of skeleton.minutiae) {
            if (sminutia.ridges.length === 1) {
                minutiae.push(new FeatureMinutia_1.FeatureMinutia(sminutia.position, sminutia.ridges[0].direction(), type));
            }
        }
    }
    static collect(ridges, valleys) {
        const minutiae = [];
        MinutiaCollector.collectFromSkeleton(minutiae, ridges, MinutiaType_1.MinutiaType.ENDING);
        MinutiaCollector.collectFromSkeleton(minutiae, valleys, MinutiaType_1.MinutiaType.BIFURCATION);
        return minutiae;
    }
}
exports.MinutiaCollector = MinutiaCollector;
//# sourceMappingURL=MinutiaCollector.js.map