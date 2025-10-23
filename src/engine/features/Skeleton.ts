// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from '../primitives/IntPoint';
import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { SkeletonType } from './SkeletonType';
import { SkeletonMinutia } from './SkeletonMinutia';

export class Skeleton {
  public readonly type: SkeletonType;
  public readonly size: IntPoint;
  public readonly minutiae: SkeletonMinutia[] = [];
  
  constructor(type: SkeletonType, size: IntPoint) {
    this.type = type;
    this.size = size;
  }
  
  addMinutia(minutia: SkeletonMinutia): void {
    this.minutiae.push(minutia);
  }
  
  removeMinutia(minutia: SkeletonMinutia): void {
    const index = this.minutiae.indexOf(minutia);
    if (index >= 0) {
      this.minutiae.splice(index, 1);
    }
  }
  
  shadow(): BooleanMatrix {
    const shadow = new BooleanMatrix(this.size);
    for (const minutia of this.minutiae) {
      shadow.set(minutia.position, true);
      for (const ridge of minutia.ridges) {
        const start = ridge.start();
        const end = ridge.end();
        if (start && end && start.position.y <= end.position.y) {
          const pointsArray = Array.isArray(ridge.points) ? ridge.points : Array.from(ridge.points);
          for (const point of pointsArray) {
            shadow.set(point, true);
          }
        }
      }
    }
    return shadow;
  }
}

