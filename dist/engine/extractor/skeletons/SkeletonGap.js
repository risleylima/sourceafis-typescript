"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonGap = void 0;
class SkeletonGap {
    compareTo(other) {
        const distanceCmp = this.distance - other.distance;
        if (distanceCmp !== 0) {
            return distanceCmp;
        }
        const end1Cmp = this.end1.position.compareTo(other.end1.position);
        if (end1Cmp !== 0) {
            return end1Cmp;
        }
        return this.end2.position.compareTo(other.end2.position);
    }
}
exports.SkeletonGap = SkeletonGap;
//# sourceMappingURL=SkeletonGap.js.map