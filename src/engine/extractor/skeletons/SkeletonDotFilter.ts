// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Skeleton } from '../../features/Skeleton';
import { SkeletonMinutia } from '../../features/SkeletonMinutia';

export class SkeletonDotFilter {
  static apply(skeleton: Skeleton): void {
    const removed: SkeletonMinutia[] = [];
    
    for (const minutia of skeleton.minutiae) {
      if (minutia.ridges.length === 0) {
        removed.push(minutia);
      }
    }
    
    for (const minutia of removed) {
      skeleton.removeMinutia(minutia);
    }
  }
}

