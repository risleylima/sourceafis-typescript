"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RootEnumerator = void 0;
const EdgeShape_1 = require("../features/EdgeShape");
const Parameters_1 = require("../configuration/Parameters");
const EdgeHashes_1 = require("./EdgeHashes");
class RootEnumerator {
    static enumerate(probe, candidate, roots) {
        const cminutiae = candidate.minutiae;
        let lookups = 0;
        let tried = 0;
        for (const shortEdges of [false, true]) {
            for (let period = 1; period < cminutiae.length; period++) {
                for (let phase = 0; phase <= period; phase++) {
                    for (let creference = phase; creference < cminutiae.length; creference += period + 1) {
                        const cneighbor = (creference + period) % cminutiae.length;
                        const cedge = new EdgeShape_1.EdgeShape(cminutiae[creference], cminutiae[cneighbor]);
                        if ((cedge.length >= Parameters_1.Parameters.MIN_ROOT_EDGE_LENGTH) !== shortEdges) {
                            continue;
                        }
                        const matches = probe.hash.get(EdgeHashes_1.EdgeHashes.hash(cedge));
                        if (matches) {
                            for (const match of matches) {
                                if (EdgeHashes_1.EdgeHashes.matching(match, cedge)) {
                                    const duplicateKey = (match.reference() << 16) | creference;
                                    if (!roots.duplicates.has(duplicateKey)) {
                                        roots.duplicates.add(duplicateKey);
                                        const pair = roots.pool.allocate();
                                        pair.probe = match.reference();
                                        pair.candidate = creference;
                                        roots.add(pair);
                                    }
                                    tried++;
                                    if (tried >= Parameters_1.Parameters.MAX_TRIED_ROOTS) {
                                        return;
                                    }
                                }
                            }
                        }
                        lookups++;
                        if (lookups >= Parameters_1.Parameters.MAX_ROOT_EDGE_LOOKUPS) {
                            return;
                        }
                    }
                }
            }
        }
    }
}
exports.RootEnumerator = RootEnumerator;
//# sourceMappingURL=RootEnumerator.js.map