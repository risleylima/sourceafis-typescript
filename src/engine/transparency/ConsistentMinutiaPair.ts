// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { MinutiaPair } from '../matcher/MinutiaPair';

export class ConsistentMinutiaPair {
  readonly probe: number;
  readonly candidate: number;

  constructor(probe: number, candidate: number) {
    this.probe = probe;
    this.candidate = candidate;
  }

  static roots(count: number, roots: (MinutiaPair | null)[]): ConsistentMinutiaPair[] {
    return roots
      .slice(0, count)
      .filter((p): p is MinutiaPair => p !== null)
      .map((p) => new ConsistentMinutiaPair(p.probe, p.candidate));
  }
}

