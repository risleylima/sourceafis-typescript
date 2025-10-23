// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { MinutiaPairPool } from './MinutiaPairPool';
import { RootList } from './RootList';
import { PairingGraph } from './PairingGraph';
import { MinutiaPair } from './MinutiaPair';
import { ScoringData } from './ScoringData';

class MinutiaPairQueue {
  private items: MinutiaPair[] = [];

  add(pair: MinutiaPair): void {
    this.items.push(pair);
    this.items.sort((a, b) => a.distance - b.distance);
  }

  remove(): MinutiaPair | undefined {
    return this.items.shift();
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  peek(): MinutiaPair | undefined {
    return this.items[0];
  }
}

export class MatcherThread {
  private static instance: MatcherThread | null = null;

  static current(): MatcherThread {
    if (!MatcherThread.instance) {
      MatcherThread.instance = new MatcherThread();
    }
    return MatcherThread.instance;
  }

  static kill(): void {
    MatcherThread.instance = null;
  }

  readonly pool = new MinutiaPairPool();
  readonly roots = new RootList(this.pool);
  readonly pairing = new PairingGraph(this.pool);
  readonly queue = new MinutiaPairQueue();
  readonly score = new ScoringData();
}

export { MinutiaPairQueue };

