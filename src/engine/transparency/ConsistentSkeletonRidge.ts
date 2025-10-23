// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from '../primitives/IntPoint';

export class ConsistentSkeletonRidge {
  readonly start: number;
  readonly end: number;
  readonly points: IntPoint[];

  constructor(start: number, end: number, points: IntPoint[]) {
    this.start = start;
    this.end = end;
    this.points = points;
  }
}

