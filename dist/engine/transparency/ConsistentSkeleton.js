"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConsistentSkeleton = void 0;
const CircularList_1 = require("../primitives/CircularList");
const ConsistentSkeletonRidge_1 = require("./ConsistentSkeletonRidge");
class ConsistentSkeleton {
    constructor(skeleton) {
        this.width = skeleton.size.x;
        this.height = skeleton.size.y;
        const offsets = new Map();
        skeleton.minutiae.forEach((m, i) => offsets.set(m, i));
        this.minutiae = skeleton.minutiae.map((m) => m.position);
        this.ridges = skeleton.minutiae
            .flatMap((m) => m.ridges
            .filter((r) => r.points instanceof CircularList_1.CircularList)
            .map((r) => new ConsistentSkeletonRidge_1.ConsistentSkeletonRidge(offsets.get(r.start()), offsets.get(r.end()), Array.isArray(r.points) ? r.points : Array.from(r.points))));
    }
}
exports.ConsistentSkeleton = ConsistentSkeleton;
//# sourceMappingURL=ConsistentSkeleton.js.map