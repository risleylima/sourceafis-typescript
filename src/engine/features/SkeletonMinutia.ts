// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from '../primitives/IntPoint';
import { SkeletonRidge } from './SkeletonRidge';

export class SkeletonMinutia {
  public readonly position: IntPoint;
  public readonly ridges: SkeletonRidge[] = [];
  
  constructor(position: IntPoint) {
    this.position = position;
  }
  
  attachStart(ridge: SkeletonRidge): void {
    if (!this.ridges.includes(ridge)) {
      this.ridges.push(ridge);
      ridge.start(this);
    }
  }
  
  detachStart(ridge: SkeletonRidge): void {
    const index = this.ridges.indexOf(ridge);
    if (index >= 0) {
      this.ridges.splice(index, 1);
      if (ridge.start() === this) {
        ridge.start(null);
      }
    }
  }
  
  toString(): string {
    return `${this.position.toString()}*${this.ridges.length}`;
  }
}

