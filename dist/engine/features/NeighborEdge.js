"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NeighborEdge = void 0;
const EdgeShape_1 = require("./EdgeShape");
const Integers_1 = require("../primitives/Integers");
const MemoryEstimates_1 = require("../primitives/MemoryEstimates");
class NeighborEdge extends EdgeShape_1.EdgeShape {
    constructor(minutiae, reference, neighbor) {
        super(minutiae[reference], minutiae[neighbor]);
        this.neighbor = neighbor;
    }
    static buildTable(minutiae) {
        const Parameters = require('../configuration/Parameters').Parameters;
        const edges = new Array(minutiae.length);
        const star = [];
        const allSqDistances = new Int32Array(minutiae.length);
        for (let reference = 0; reference < edges.length; reference++) {
            const rminutia = minutiae[reference];
            let maxSqDistance = Number.MAX_SAFE_INTEGER;
            if (minutiae.length - 1 > Parameters.EDGE_TABLE_NEIGHBORS) {
                for (let neighbor = 0; neighbor < minutiae.length; neighbor++) {
                    const nminutia = minutiae[neighbor];
                    allSqDistances[neighbor] =
                        Integers_1.Integers.sq(rminutia.x - nminutia.x) +
                            Integers_1.Integers.sq(rminutia.y - nminutia.y);
                }
                const sortedDistances = Array.from(allSqDistances).sort((a, b) => a - b);
                maxSqDistance = sortedDistances[Parameters.EDGE_TABLE_NEIGHBORS];
            }
            for (let neighbor = 0; neighbor < minutiae.length; neighbor++) {
                const nminutia = minutiae[neighbor];
                const sqDistance = Integers_1.Integers.sq(rminutia.x - nminutia.x) + Integers_1.Integers.sq(rminutia.y - nminutia.y);
                if (neighbor !== reference && sqDistance <= maxSqDistance) {
                    star.push(new NeighborEdge(minutiae, reference, neighbor));
                }
            }
            star.sort((a, b) => {
                const lengthCmp = a.length - b.length;
                if (lengthCmp !== 0)
                    return lengthCmp;
                return a.neighbor - b.neighbor;
            });
            while (star.length > Parameters.EDGE_TABLE_NEIGHBORS) {
                star.pop();
            }
            edges[reference] = [...star];
            star.length = 0;
        }
        return edges;
    }
    static memory() {
        return MemoryEstimates_1.MemoryEstimates.object(2 * 2 + 2 * 4, 4);
    }
}
exports.NeighborEdge = NeighborEdge;
//# sourceMappingURL=NeighborEdge.js.map