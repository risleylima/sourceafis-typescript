"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IndexedEdge = void 0;
const EdgeShape_1 = require("./EdgeShape");
const MemoryEstimates_1 = require("../primitives/MemoryEstimates");
class IndexedEdge extends EdgeShape_1.EdgeShape {
    constructor(minutiae, reference, neighbor) {
        super(minutiae[reference], minutiae[neighbor]);
        this._reference = reference;
        this._neighbor = neighbor;
    }
    reference() {
        return this._reference;
    }
    neighbor() {
        return this._neighbor;
    }
    static memory() {
        return MemoryEstimates_1.MemoryEstimates.object(2 + 2 * 4 + 2 * 1, 4);
    }
}
exports.IndexedEdge = IndexedEdge;
//# sourceMappingURL=IndexedEdge.js.map