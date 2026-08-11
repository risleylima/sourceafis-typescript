"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonPoreFilter = void 0;
const SkeletonRidge_1 = require("../../features/SkeletonRidge");
const Parameters_1 = require("../../configuration/Parameters");
const TransparencySink_1 = require("../../transparency/TransparencySink");
const SkeletonKnotFilter_1 = require("./SkeletonKnotFilter");
class SkeletonPoreFilter {
    static apply(skeleton) {
        for (const minutia of skeleton.minutiae) {
            if (minutia.ridges.length === 3) {
                for (let exit = 0; exit < 3; exit++) {
                    const exitRidge = minutia.ridges[exit];
                    const arm1 = minutia.ridges[(exit + 1) % 3];
                    const arm2 = minutia.ridges[(exit + 2) % 3];
                    const arm1End = arm1.end();
                    const arm2End = arm2.end();
                    const exitEnd = exitRidge.end();
                    if (arm1End === arm2End &&
                        exitEnd !== arm1End &&
                        arm1End !== minutia &&
                        exitEnd !== minutia) {
                        const end = arm1End;
                        const arm1Len = Array.isArray(arm1.points) ? arm1.points.length : arm1.points.length;
                        const arm2Len = Array.isArray(arm2.points) ? arm2.points.length : arm2.points.length;
                        if (end.ridges.length === 3 &&
                            arm1Len <= Parameters_1.Parameters.MAX_PORE_ARM &&
                            arm2Len <= Parameters_1.Parameters.MAX_PORE_ARM) {
                            arm1.detach();
                            arm2.detach();
                            const merged = new SkeletonRidge_1.SkeletonRidge();
                            merged.start(minutia);
                            merged.end(end);
                            for (const point of minutia.position.lineTo(end.position)) {
                                merged.points.push(point);
                            }
                        }
                        break;
                    }
                }
            }
        }
        SkeletonKnotFilter_1.SkeletonKnotFilter.apply(skeleton);
        TransparencySink_1.TransparencySink.current().logSkeleton('removed-pores', skeleton);
    }
}
exports.SkeletonPoreFilter = SkeletonPoreFilter;
//# sourceMappingURL=SkeletonPoreFilter.js.map