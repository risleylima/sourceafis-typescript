"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonKnotFilter = void 0;
const SkeletonDotFilter_1 = require("./SkeletonDotFilter");
class SkeletonKnotFilter {
    static apply(skeleton) {
        for (const minutia of skeleton.minutiae) {
            if (minutia.ridges.length === 2 &&
                minutia.ridges[0].reversed !== minutia.ridges[1]) {
                let extended = minutia.ridges[0].reversed;
                let removed = minutia.ridges[1];
                if (extended.points.length < removed.points.length) {
                    const tmp = extended;
                    extended = removed;
                    removed = tmp;
                    extended = extended.reversed;
                    removed = removed.reversed;
                }
                if (Array.isArray(extended.points)) {
                    extended.points.splice(extended.points.length - 1, 1);
                }
                else {
                    extended.points.pop();
                }
                for (const point of removed.points) {
                    extended.points.push(point);
                }
                extended.end(removed.end());
                removed.detach();
            }
        }
        SkeletonDotFilter_1.SkeletonDotFilter.apply(skeleton);
    }
}
exports.SkeletonKnotFilter = SkeletonKnotFilter;
//# sourceMappingURL=SkeletonKnotFilter.js.map