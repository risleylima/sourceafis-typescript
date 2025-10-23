// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Skeleton } from '../../features/Skeleton';
import { Parameters } from '../../configuration/Parameters';
import { TransparencySink } from '../../transparency/TransparencySink';
import { SkeletonDotFilter } from './SkeletonDotFilter';

export class SkeletonFragmentFilter {
  static apply(skeleton: Skeleton): void {
    for (const minutia of skeleton.minutiae) {
      if (minutia.ridges.length === 1) {
        const ridge = minutia.ridges[0];
        const endMinutia = ridge.end();
        const pointsLen = Array.isArray(ridge.points) ? ridge.points.length : ridge.points.length;
        
        if (
          endMinutia &&
          endMinutia.ridges.length === 1 &&
          pointsLen < Parameters.MIN_FRAGMENT_LENGTH
        ) {
          ridge.detach();
        }
      }
    }
    
    SkeletonDotFilter.apply(skeleton);
    TransparencySink.current().logSkeleton('removed-fragments', skeleton);
  }
}

