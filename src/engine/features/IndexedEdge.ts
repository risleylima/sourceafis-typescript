// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { EdgeShape } from './EdgeShape';
import { SearchMinutia } from './SearchMinutia';
import { MemoryEstimates } from '../primitives/MemoryEstimates';

export class IndexedEdge extends EdgeShape {
  private readonly _reference: number;
  private readonly _neighbor: number;
  
  constructor(minutiae: SearchMinutia[], reference: number, neighbor: number) {
    super(minutiae[reference], minutiae[neighbor]);
    this._reference = reference;
    this._neighbor = neighbor;
  }
  
  reference(): number {
    return this._reference;
  }
  
  neighbor(): number {
    return this._neighbor;
  }
  
  static memory(): number {
    return MemoryEstimates.object(2 + 2 * 4 + 2 * 1, 4); // short + 2 floats + 2 bytes
  }
}

