// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IndexedEdge } from '../features/IndexedEdge';

export class ConsistentHashEntry {
  readonly key: number;
  readonly edges: IndexedEdge[];

  constructor(key: number, edges: IndexedEdge[]) {
    this.key = key;
    this.edges = edges;
  }
}

