// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Skeleton } from '../features/Skeleton';
import { SkeletonMinutia } from '../features/SkeletonMinutia';
import { IntPoint } from '../primitives/IntPoint';
import { CircularList } from '../primitives/CircularList';
import { ConsistentSkeletonRidge } from './ConsistentSkeletonRidge';

export class ConsistentSkeleton {
  readonly width: number;
  readonly height: number;
  readonly minutiae: IntPoint[];
  readonly ridges: ConsistentSkeletonRidge[];

  constructor(skeleton: Skeleton) {
    this.width = skeleton.size.x;
    this.height = skeleton.size.y;
    
    const offsets = new Map<SkeletonMinutia, number>();
    skeleton.minutiae.forEach((m, i) => offsets.set(m, i));
    
    this.minutiae = skeleton.minutiae.map((m) => m.position);
    
    this.ridges = skeleton.minutiae
      .flatMap((m) =>
        m.ridges
          .filter((r) => r.points instanceof CircularList)
          .map(
            (r) =>
              new ConsistentSkeletonRidge(
                offsets.get(r.start()!)!,
                offsets.get(r.end()!)!,
                Array.isArray(r.points) ? r.points : Array.from(r.points)
              )
          )
      );
  }
}

