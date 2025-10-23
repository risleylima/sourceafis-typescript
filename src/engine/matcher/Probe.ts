// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { SearchTemplate } from '../templates/SearchTemplate';
import { IndexedEdge } from '../features/IndexedEdge';
import { MemoryEstimates } from '../primitives/MemoryEstimates';

export class Probe {
  static readonly NULL = new Probe(SearchTemplate.EMPTY, new Map());

  readonly template: SearchTemplate;
  readonly hash: Map<number, IndexedEdge[]>;

  constructor(template: SearchTemplate, edgeHash: Map<number, IndexedEdge[]>) {
    this.template = template;
    this.hash = edgeHash;
  }

  memory(): number {
    let hashMemory = 0;
    for (const list of this.hash.values()) {
      hashMemory +=
        MemoryEstimates.object(4 + MemoryEstimates.REFERENCE, MemoryEstimates.REFERENCE) +
        MemoryEstimates.array(MemoryEstimates.REFERENCE, Math.max(10, Math.floor(list.length * 1.5))) +
        list.length * IndexedEdge.memory();
    }
    
    return (
      MemoryEstimates.object(2 * MemoryEstimates.REFERENCE, MemoryEstimates.REFERENCE) +
      this.template.memory() +
      MemoryEstimates.object(10 * MemoryEstimates.REFERENCE, MemoryEstimates.REFERENCE) +
      MemoryEstimates.array(4, Math.floor(this.hash.size * 1.5)) +
      MemoryEstimates.array(MemoryEstimates.REFERENCE, Math.floor(this.hash.size * 1.5)) +
      hashMemory
    );
  }
}


