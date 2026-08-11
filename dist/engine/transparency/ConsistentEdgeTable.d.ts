import { NeighborEdge } from '../features/NeighborEdge';
export declare class ConsistentEdgeTable {
    readonly table: ConsistentEdgeTableEntry[];
    constructor(edges: NeighborEdge[][]);
}
export declare class ConsistentEdgeTableEntry {
    readonly reference: number;
    readonly edges: ConsistentEdge[];
    constructor(reference: number, edges: NeighborEdge[]);
}
export declare class ConsistentEdge {
    readonly neighbor: number;
    readonly length: number;
    readonly referenceAngle: number;
    readonly neighborAngle: number;
    constructor(edge: NeighborEdge);
}
//# sourceMappingURL=ConsistentEdgeTable.d.ts.map