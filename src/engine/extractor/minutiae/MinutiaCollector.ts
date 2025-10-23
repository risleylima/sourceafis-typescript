// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Skeleton } from '../../features/Skeleton';
import { FeatureMinutia } from '../../features/FeatureMinutia';
import { MinutiaType } from '../../features/MinutiaType';

export class MinutiaCollector {
  static collectFromSkeleton(
    minutiae: FeatureMinutia[],
    skeleton: Skeleton,
    type: MinutiaType
  ): void {
    for (const sminutia of skeleton.minutiae) {
      if (sminutia.ridges.length === 1) {
        minutiae.push(
          new FeatureMinutia(
            sminutia.position,
            sminutia.ridges[0].direction(),
            type
          )
        );
      }
    }
  }

  static collect(ridges: Skeleton, valleys: Skeleton): FeatureMinutia[] {
    const minutiae: FeatureMinutia[] = [];
    MinutiaCollector.collectFromSkeleton(minutiae, ridges, MinutiaType.ENDING);
    MinutiaCollector.collectFromSkeleton(minutiae, valleys, MinutiaType.BIFURCATION);
    return minutiae;
  }
}

