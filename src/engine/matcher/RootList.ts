// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { MinutiaPairPool } from './MinutiaPairPool';
import { MinutiaPair } from './MinutiaPair';
import { Parameters } from '../configuration/Parameters';

export class RootList {
  readonly pool: MinutiaPairPool;
  count: number = 0;
  readonly pairs: (MinutiaPair | null)[] = new Array(Parameters.MAX_TRIED_ROOTS).fill(null);
  readonly duplicates: Set<number> = new Set();

  constructor(pool: MinutiaPairPool) {
    this.pool = pool;
  }

  add(pair: MinutiaPair): void {
    this.pairs[this.count] = pair;
    this.count++;
  }

  discard(): void {
    for (let i = 0; i < this.count; i++) {
      this.pool.release(this.pairs[i]!);
      this.pairs[i] = null;
    }
    this.count = 0;
    this.duplicates.clear();
  }
}

