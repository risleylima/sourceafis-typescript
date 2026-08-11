"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EdgeHashes = void 0;
const IndexedEdge_1 = require("../features/IndexedEdge");
const FloatAngle_1 = require("../primitives/FloatAngle");
const Parameters_1 = require("../configuration/Parameters");
const TransparencySink_1 = require("../transparency/TransparencySink");
class EdgeHashes {
    static hash(edge) {
        const lengthBin = Math.floor(edge.length / Parameters_1.Parameters.MAX_DISTANCE_ERROR);
        const referenceAngleBin = Math.floor(edge.referenceAngle / Parameters_1.Parameters.MAX_ANGLE_ERROR);
        const neighborAngleBin = Math.floor(edge.neighborAngle / Parameters_1.Parameters.MAX_ANGLE_ERROR);
        return (referenceAngleBin << 24) + (neighborAngleBin << 16) + lengthBin;
    }
    static matching(probe, candidate) {
        const lengthDelta = probe.length - candidate.length;
        if (lengthDelta >= -Parameters_1.Parameters.MAX_DISTANCE_ERROR &&
            lengthDelta <= Parameters_1.Parameters.MAX_DISTANCE_ERROR) {
            const referenceDelta = FloatAngle_1.FloatAngle.difference(probe.referenceAngle, candidate.referenceAngle);
            if (referenceDelta <= Parameters_1.Parameters.MAX_ANGLE_ERROR ||
                referenceDelta >= EdgeHashes.COMPLEMENTARY_MAX_ANGLE_ERROR) {
                const neighborDelta = FloatAngle_1.FloatAngle.difference(probe.neighborAngle, candidate.neighborAngle);
                if (neighborDelta <= Parameters_1.Parameters.MAX_ANGLE_ERROR ||
                    neighborDelta >= EdgeHashes.COMPLEMENTARY_MAX_ANGLE_ERROR) {
                    return true;
                }
            }
        }
        return false;
    }
    static coverage(edge) {
        const minLengthBin = Math.floor((edge.length - Parameters_1.Parameters.MAX_DISTANCE_ERROR) / Parameters_1.Parameters.MAX_DISTANCE_ERROR);
        const maxLengthBin = Math.floor((edge.length + Parameters_1.Parameters.MAX_DISTANCE_ERROR) / Parameters_1.Parameters.MAX_DISTANCE_ERROR);
        const angleBins = Math.ceil((2 * Math.PI) / Parameters_1.Parameters.MAX_ANGLE_ERROR);
        const minReferenceBin = Math.floor(FloatAngle_1.FloatAngle.difference(edge.referenceAngle, Parameters_1.Parameters.MAX_ANGLE_ERROR) /
            Parameters_1.Parameters.MAX_ANGLE_ERROR);
        const maxReferenceBin = Math.floor(FloatAngle_1.FloatAngle.add(edge.referenceAngle, Parameters_1.Parameters.MAX_ANGLE_ERROR) / Parameters_1.Parameters.MAX_ANGLE_ERROR);
        const endReferenceBin = (maxReferenceBin + 1) % angleBins;
        const minNeighborBin = Math.floor(FloatAngle_1.FloatAngle.difference(edge.neighborAngle, Parameters_1.Parameters.MAX_ANGLE_ERROR) /
            Parameters_1.Parameters.MAX_ANGLE_ERROR);
        const maxNeighborBin = Math.floor(FloatAngle_1.FloatAngle.add(edge.neighborAngle, Parameters_1.Parameters.MAX_ANGLE_ERROR) / Parameters_1.Parameters.MAX_ANGLE_ERROR);
        const endNeighborBin = (maxNeighborBin + 1) % angleBins;
        const coverage = [];
        for (let lengthBin = minLengthBin; lengthBin <= maxLengthBin; lengthBin++) {
            for (let referenceBin = minReferenceBin; referenceBin !== endReferenceBin; referenceBin = (referenceBin + 1) % angleBins) {
                for (let neighborBin = minNeighborBin; neighborBin !== endNeighborBin; neighborBin = (neighborBin + 1) % angleBins) {
                    coverage.push((referenceBin << 24) + (neighborBin << 16) + lengthBin);
                }
            }
        }
        return coverage;
    }
    static build(template) {
        const map = new Map();
        for (let reference = 0; reference < template.minutiae.length; reference++) {
            for (let neighbor = 0; neighbor < template.minutiae.length; neighbor++) {
                if (reference !== neighbor) {
                    const edge = new IndexedEdge_1.IndexedEdge(template.minutiae, reference, neighbor);
                    for (const hash of EdgeHashes.coverage(edge)) {
                        let list = map.get(hash);
                        if (!list) {
                            list = [];
                            map.set(hash, list);
                        }
                        list.push(edge);
                    }
                }
            }
        }
        TransparencySink_1.TransparencySink.current().logEdgeHash(map);
        return map;
    }
}
exports.EdgeHashes = EdgeHashes;
EdgeHashes.COMPLEMENTARY_MAX_ANGLE_ERROR = FloatAngle_1.FloatAngle.complementary(Parameters_1.Parameters.MAX_ANGLE_ERROR);
//# sourceMappingURL=EdgeHashes.js.map