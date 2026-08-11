"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonDotFilter = void 0;
class SkeletonDotFilter {
    static apply(skeleton) {
        const removed = [];
        for (const minutia of skeleton.minutiae) {
            if (minutia.ridges.length === 0) {
                removed.push(minutia);
            }
        }
        for (const minutia of removed) {
            skeleton.removeMinutia(minutia);
        }
    }
}
exports.SkeletonDotFilter = SkeletonDotFilter;
//# sourceMappingURL=SkeletonDotFilter.js.map