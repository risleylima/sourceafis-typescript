// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { MinutiaPairPool } from './MinutiaPairPool';
import { MinutiaPair } from './MinutiaPair';
import { SearchTemplate } from '../templates/SearchTemplate';
import { Probe } from './Probe';

export class PairingGraph {
  readonly pool: MinutiaPairPool;
  count: number = 0;
  tree: (MinutiaPair | null)[] = [null];
  byProbe: (MinutiaPair | null)[] = [null];
  byCandidate: (MinutiaPair | null)[] = [null];
  readonly supportList: MinutiaPair[] = [];
  supportEnabled: boolean = false;

  constructor(pool: MinutiaPairPool) {
    this.pool = pool;
  }

  reserveProbe(probe: Probe): void {
    const capacity = probe.template.minutiae.length;
    if (capacity > this.tree.length) {
      this.tree = new Array(capacity).fill(null);
      this.byProbe = new Array(capacity).fill(null);
    }
  }

  reserveCandidate(candidate: SearchTemplate): void {
    const capacity = candidate.minutiae.length;
    if (this.byCandidate.length < capacity) {
      this.byCandidate = new Array(capacity).fill(null);
    }
  }

  addPair(pair: MinutiaPair): void {
    this.tree[this.count] = pair;
    this.byProbe[pair.probe] = pair;
    this.byCandidate[pair.candidate] = pair;
    this.count++;
  }

  supportPair(pair: MinutiaPair): void {
    if (
      this.byProbe[pair.probe] !== null &&
      this.byProbe[pair.probe]!.candidate === pair.candidate
    ) {
      this.byProbe[pair.probe]!.supportingEdges++;
      this.byProbe[pair.probeRef]!.supportingEdges++;
      
      if (this.supportEnabled) {
        this.supportList.push(pair);
      } else {
        this.pool.release(pair);
      }
    } else {
      this.pool.release(pair);
    }
  }

  clear(): void {
    for (let i = 0; i < this.count; i++) {
      this.byProbe[this.tree[i]!.probe] = null;
      this.byCandidate[this.tree[i]!.candidate] = null;
      
      // Não release root, apenas reset supporting edge count
      if (i > 0) {
        this.pool.release(this.tree[i]!);
      } else {
        this.tree[0]!.supportingEdges = 0;
      }
      
      this.tree[i] = null;
    }
    
    this.count = 0;
    
    if (this.supportEnabled) {
      for (const pair of this.supportList) {
        this.pool.release(pair);
      }
      this.supportList.length = 0;
    }
  }
}

