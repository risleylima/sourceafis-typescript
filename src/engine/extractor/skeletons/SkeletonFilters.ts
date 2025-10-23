// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Skeleton } from '../../features/Skeleton';
import { TransparencySink } from '../../transparency/TransparencySink';
import { SkeletonDotFilter } from './SkeletonDotFilter';
import { SkeletonPoreFilter } from './SkeletonPoreFilter';
import { SkeletonGapFilter } from './SkeletonGapFilter';
import { SkeletonTailFilter } from './SkeletonTailFilter';
import { SkeletonFragmentFilter } from './SkeletonFragmentFilter';

export class SkeletonFilters {
  static apply(skeleton: Skeleton): void {
    SkeletonDotFilter.apply(skeleton);
    TransparencySink.current().logSkeleton('removed-dots', skeleton);
    SkeletonPoreFilter.apply(skeleton);
    SkeletonGapFilter.apply(skeleton);
    SkeletonTailFilter.apply(skeleton);
    SkeletonFragmentFilter.apply(skeleton);
  }
}

