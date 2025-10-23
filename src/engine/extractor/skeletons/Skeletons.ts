// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Skeleton } from '../../features/Skeleton';
import { SkeletonType } from '../../features/SkeletonType';
import { BooleanMatrix } from '../../primitives/BooleanMatrix';
import { TransparencySink } from '../../transparency/TransparencySink';
import { BinaryThinning } from './BinaryThinning';
import { SkeletonTracing } from './SkeletonTracing';
import { SkeletonFilters } from './SkeletonFilters';

export class Skeletons {
  static create(binary: BooleanMatrix, type: SkeletonType): Skeleton {
    TransparencySink.current().log(type.prefix + 'binarized-skeleton', binary);
    const thinned = BinaryThinning.thin(binary, type);
    const skeleton = SkeletonTracing.trace(thinned, type);
    SkeletonFilters.apply(skeleton);
    return skeleton;
  }
}

