// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Skeleton } from '../../features/Skeleton';
import { Parameters } from '../../configuration/Parameters';
import { TransparencySink } from '../../transparency/TransparencySink';
import { SkeletonDotFilter } from './SkeletonDotFilter';
import { SkeletonKnotFilter } from './SkeletonKnotFilter';

export class SkeletonTailFilter {
  static apply(skeleton: Skeleton): void {
    for (const minutia of skeleton.minutiae) {
      const endMinutia = minutia.ridges.length === 1 ? minutia.ridges[0].end() : null;
      if (endMinutia && endMinutia.ridges.length >= 3) {
        const pointsLen = Array.isArray(minutia.ridges[0].points) 
          ? minutia.ridges[0].points.length 
          : minutia.ridges[0].points.length;
        if (pointsLen < Parameters.MIN_TAIL_LENGTH) {
          minutia.ridges[0].detach();
        }
      }
    }
    
    SkeletonDotFilter.apply(skeleton);
    SkeletonKnotFilter.apply(skeleton);
    TransparencySink.current().logSkeleton('removed-tails', skeleton);
  }
}

