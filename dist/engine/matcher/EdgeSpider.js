"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EdgeSpider = void 0;
const FloatAngle_1 = require("../primitives/FloatAngle");
const Parameters_1 = require("../configuration/Parameters");
class EdgeSpider {
    static matchPairs(pstar, cstar, pool) {
        const results = [];
        let start = 0;
        let end = 0;
        for (let cindex = 0; cindex < cstar.length; cindex++) {
            const cedge = cstar[cindex];
            while (start < pstar.length && pstar[start].length < cedge.length - Parameters_1.Parameters.MAX_DISTANCE_ERROR) {
                start++;
            }
            if (end < start) {
                end = start;
            }
            while (end < pstar.length && pstar[end].length <= cedge.length + Parameters_1.Parameters.MAX_DISTANCE_ERROR) {
                end++;
            }
            for (let pindex = start; pindex < end; pindex++) {
                const pedge = pstar[pindex];
                const rdiff = FloatAngle_1.FloatAngle.difference(pedge.referenceAngle, cedge.referenceAngle);
                if (rdiff <= Parameters_1.Parameters.MAX_ANGLE_ERROR ||
                    rdiff >= EdgeSpider.COMPLEMENTARY_MAX_ANGLE_ERROR) {
                    const ndiff = FloatAngle_1.FloatAngle.difference(pedge.neighborAngle, cedge.neighborAngle);
                    if (ndiff <= Parameters_1.Parameters.MAX_ANGLE_ERROR ||
                        ndiff >= EdgeSpider.COMPLEMENTARY_MAX_ANGLE_ERROR) {
                        const pair = pool.allocate();
                        pair.probe = pedge.neighbor;
                        pair.candidate = cedge.neighbor;
                        pair.distance = cedge.length;
                        results.push(pair);
                    }
                }
            }
        }
        return results;
    }
    static collectEdges(pedges, cedges, pairing, queue) {
        const reference = pairing.tree[pairing.count - 1];
        const pstar = pedges[reference.probe];
        const cstar = cedges[reference.candidate];
        for (const pair of EdgeSpider.matchPairs(pstar, cstar, pairing.pool)) {
            pair.probeRef = reference.probe;
            pair.candidateRef = reference.candidate;
            if (pairing.byCandidate[pair.candidate] === null &&
                pairing.byProbe[pair.probe] === null) {
                queue.add(pair);
            }
            else {
                pairing.supportPair(pair);
            }
        }
    }
    static skipPaired(pairing, queue) {
        while (!queue.isEmpty() &&
            (pairing.byProbe[queue.peek().probe] !== null ||
                pairing.byCandidate[queue.peek().candidate] !== null)) {
            pairing.supportPair(queue.remove());
        }
    }
    static crawl(pedges, cedges, pairing, root, queue) {
        queue.add(root);
        do {
            pairing.addPair(queue.remove());
            EdgeSpider.collectEdges(pedges, cedges, pairing, queue);
            EdgeSpider.skipPaired(pairing, queue);
        } while (!queue.isEmpty());
    }
}
exports.EdgeSpider = EdgeSpider;
EdgeSpider.COMPLEMENTARY_MAX_ANGLE_ERROR = FloatAngle_1.FloatAngle.complementary(Parameters_1.Parameters.MAX_ANGLE_ERROR);
//# sourceMappingURL=EdgeSpider.js.map