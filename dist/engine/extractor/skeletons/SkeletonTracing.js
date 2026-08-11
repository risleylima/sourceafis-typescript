"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonTracing = void 0;
const Skeleton_1 = require("../../features/Skeleton");
const SkeletonMinutia_1 = require("../../features/SkeletonMinutia");
const SkeletonRidge_1 = require("../../features/SkeletonRidge");
const IntPoint_1 = require("../../primitives/IntPoint");
const TransparencySink_1 = require("../../transparency/TransparencySink");
class SkeletonTracing {
    static findMinutiae(thinned) {
        const result = [];
        for (const at of thinned.size()) {
            if (thinned.get(at)) {
                let count = 0;
                for (const relative of IntPoint_1.IntPoint.CORNER_NEIGHBORS) {
                    if (thinned.get(at.plus(relative), false)) {
                        count++;
                    }
                }
                if (count === 1 || count > 2) {
                    result.push(at);
                }
            }
        }
        return result;
    }
    static linkNeighboringMinutiae(minutiae) {
        const linking = new Map();
        for (const minutiaPos of minutiae) {
            let ownLinks = null;
            for (const neighborRelative of IntPoint_1.IntPoint.CORNER_NEIGHBORS) {
                const neighborPos = minutiaPos.plus(neighborRelative);
                const neighborKey = `${neighborPos.x},${neighborPos.y}`;
                if (linking.has(neighborKey)) {
                    const neighborLinks = linking.get(neighborKey);
                    if (neighborLinks !== ownLinks) {
                        if (ownLinks !== null) {
                            neighborLinks.push(...ownLinks);
                            for (const mergedPos of ownLinks) {
                                linking.set(`${mergedPos.x},${mergedPos.y}`, neighborLinks);
                            }
                        }
                        ownLinks = neighborLinks;
                    }
                }
            }
            if (ownLinks === null) {
                ownLinks = [];
            }
            ownLinks.push(minutiaPos);
            linking.set(`${minutiaPos.x},${minutiaPos.y}`, ownLinks);
        }
        return linking;
    }
    static minutiaCenters(skeleton, linking) {
        const centers = new Map();
        const sortedKeys = Array.from(linking.keys()).sort();
        for (const currentKey of sortedKeys) {
            const linkedMinutiae = linking.get(currentKey);
            const primaryPos = linkedMinutiae[0];
            const primaryKey = `${primaryPos.x},${primaryPos.y}`;
            if (!centers.has(primaryKey)) {
                let sum = IntPoint_1.IntPoint.ZERO;
                for (const linkedPos of linkedMinutiae) {
                    sum = sum.plus(linkedPos);
                }
                const center = new IntPoint_1.IntPoint(Math.floor(sum.x / linkedMinutiae.length), Math.floor(sum.y / linkedMinutiae.length));
                const minutia = new SkeletonMinutia_1.SkeletonMinutia(center);
                skeleton.addMinutia(minutia);
                centers.set(primaryKey, minutia);
            }
            centers.set(currentKey, centers.get(primaryKey));
        }
        return centers;
    }
    static traceRidges(thinned, minutiaePoints) {
        const leads = new Map();
        const sortedKeys = Array.from(minutiaePoints.keys()).sort();
        for (const minutiaKey of sortedKeys) {
            const minutiaPoint = minutiaePoints.get(minutiaKey).position;
            for (const startRelative of IntPoint_1.IntPoint.CORNER_NEIGHBORS) {
                const start = minutiaPoint.plus(startRelative);
                const startKey = `${start.x},${start.y}`;
                if (thinned.get(start, false) &&
                    !minutiaePoints.has(startKey) &&
                    !leads.has(startKey)) {
                    const ridge = new SkeletonRidge_1.SkeletonRidge();
                    ridge.points.push(minutiaPoint);
                    ridge.points.push(start);
                    let previous = minutiaPoint;
                    let current = start;
                    do {
                        let next = null;
                        for (const nextRelative of IntPoint_1.IntPoint.CORNER_NEIGHBORS) {
                            const candidate = current.plus(nextRelative);
                            if (thinned.get(candidate, false) && !candidate.equals(previous)) {
                                next = candidate;
                                break;
                            }
                        }
                        if (next === null) {
                            break;
                        }
                        previous = current;
                        current = next;
                        ridge.points.push(current);
                    } while (!minutiaePoints.has(`${current.x},${current.y}`));
                    const end = current;
                    ridge.start(minutiaePoints.get(minutiaKey));
                    ridge.end(minutiaePoints.get(`${end.x},${end.y}`));
                    const point1 = Array.isArray(ridge.points) ? ridge.points[1] : ridge.points.get(1);
                    const revPoint1 = Array.isArray(ridge.reversed.points) ? ridge.reversed.points[1] : ridge.reversed.points.get(1);
                    leads.set(`${point1.x},${point1.y}`, ridge);
                    leads.set(`${revPoint1.x},${revPoint1.y}`, ridge);
                }
            }
        }
    }
    static fixLinkingGaps(skeleton) {
        for (const minutia of skeleton.minutiae) {
            for (const ridge of minutia.ridges) {
                const point0 = Array.isArray(ridge.points) ? ridge.points[0] : ridge.points.get(0);
                if (!point0.equals(minutia.position)) {
                    const filling = point0.lineTo(minutia.position);
                    for (let i = 1; i < filling.length; i++) {
                        if (Array.isArray(ridge.reversed.points)) {
                            ridge.reversed.points.push(filling[i]);
                        }
                        else {
                            ridge.reversed.points.push(filling[i]);
                        }
                    }
                }
            }
        }
    }
    static trace(thinned, type) {
        const skeleton = new Skeleton_1.Skeleton(type, thinned.size());
        const minutiaPoints = SkeletonTracing.findMinutiae(thinned);
        const linking = SkeletonTracing.linkNeighboringMinutiae(minutiaPoints);
        const minutiaMap = SkeletonTracing.minutiaCenters(skeleton, linking);
        SkeletonTracing.traceRidges(thinned, minutiaMap);
        SkeletonTracing.fixLinkingGaps(skeleton);
        TransparencySink_1.TransparencySink.current().logSkeleton('traced-skeleton', skeleton);
        return skeleton;
    }
}
exports.SkeletonTracing = SkeletonTracing;
//# sourceMappingURL=SkeletonTracing.js.map