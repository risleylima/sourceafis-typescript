// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { NeighborEdge } from '../features/NeighborEdge';

/**
 * Consistent representation of edge table for transparency logging
 * https://sourceafis.machinezoo.com/transparency/edge-table
 */
export class ConsistentEdgeTable {
  readonly table: ConsistentEdgeTableEntry[];

  constructor(edges: NeighborEdge[][]) {
    this.table = edges.map((star, reference) => 
      new ConsistentEdgeTableEntry(reference, star)
    );
  }
}

export class ConsistentEdgeTableEntry {
  readonly reference: number;
  readonly edges: ConsistentEdge[];

  constructor(reference: number, edges: NeighborEdge[]) {
    this.reference = reference;
    this.edges = edges.map(edge => new ConsistentEdge(edge));
  }
}

export class ConsistentEdge {
  readonly neighbor: number;
  readonly length: number;
  readonly referenceAngle: number;
  readonly neighborAngle: number;

  constructor(edge: NeighborEdge) {
    this.neighbor = edge.neighbor;
    this.length = edge.length;
    this.referenceAngle = edge.referenceAngle;
    this.neighborAngle = edge.neighborAngle;
  }
}

