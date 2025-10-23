// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { SkeletonMinutia } from '../../features/SkeletonMinutia';

export class SkeletonGap implements Comparable<SkeletonGap> {
  distance!: number;
  end1!: SkeletonMinutia;
  end2!: SkeletonMinutia;

  compareTo(other: SkeletonGap): number {
    const distanceCmp = this.distance - other.distance;
    if (distanceCmp !== 0) {
      return distanceCmp;
    }
    
    const end1Cmp = this.end1.position.compareTo(other.end1.position);
    if (end1Cmp !== 0) {
      return end1Cmp;
    }
    
    return this.end2.position.compareTo(other.end2.position);
  }
}

interface Comparable<T> {
  compareTo(other: T): number;
}

