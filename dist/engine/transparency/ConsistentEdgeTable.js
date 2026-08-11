"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConsistentEdge = exports.ConsistentEdgeTableEntry = exports.ConsistentEdgeTable = void 0;
class ConsistentEdgeTable {
    constructor(edges) {
        this.table = edges.map((star, reference) => new ConsistentEdgeTableEntry(reference, star));
    }
}
exports.ConsistentEdgeTable = ConsistentEdgeTable;
class ConsistentEdgeTableEntry {
    constructor(reference, edges) {
        this.reference = reference;
        this.edges = edges.map(edge => new ConsistentEdge(edge));
    }
}
exports.ConsistentEdgeTableEntry = ConsistentEdgeTableEntry;
class ConsistentEdge {
    constructor(edge) {
        this.neighbor = edge.neighbor;
        this.length = edge.length;
        this.referenceAngle = edge.referenceAngle;
        this.neighborAngle = edge.neighborAngle;
    }
}
exports.ConsistentEdge = ConsistentEdge;
//# sourceMappingURL=ConsistentEdgeTable.js.map