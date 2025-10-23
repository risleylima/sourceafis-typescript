// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Skeleton } from '../../features/Skeleton';
import { SkeletonMinutia } from '../../features/SkeletonMinutia';
import { SkeletonRidge } from '../../features/SkeletonRidge';
import { BooleanMatrix } from '../../primitives/BooleanMatrix';
import { DoubleAngle } from '../../primitives/DoubleAngle';
import { IntPoint } from '../../primitives/IntPoint';
import { Integers } from '../../primitives/Integers';
import { Parameters } from '../../configuration/Parameters';
import { TransparencySink } from '../../transparency/TransparencySink';
import { SkeletonGap } from './SkeletonGap';
import { SkeletonKnotFilter } from './SkeletonKnotFilter';

export class SkeletonGapFilter {
  private static addGapRidge(shadow: BooleanMatrix, gap: SkeletonGap, line: IntPoint[]): void {
    const ridge = new SkeletonRidge();
    
    for (const point of line) {
      ridge.points.push(point);
    }
    
    ridge.start(gap.end1);
    ridge.end(gap.end2);
    
    for (const point of line) {
      shadow.set(point, true);
    }
  }

  private static isRidgeOverlapping(line: IntPoint[], shadow: BooleanMatrix): boolean {
    for (
      let i = Parameters.TOLERATED_GAP_OVERLAP;
      i < line.length - Parameters.TOLERATED_GAP_OVERLAP;
      i++
    ) {
      if (shadow.get(line[i])) {
        return true;
      }
    }
    return false;
  }

  private static angleSampleForGapRemoval(minutia: SkeletonMinutia): IntPoint {
    const ridge = minutia.ridges[0];
    const pointsLen = Array.isArray(ridge.points) ? ridge.points.length : ridge.points.length;
    if (Parameters.GAP_ANGLE_OFFSET < pointsLen) {
      return Array.isArray(ridge.points) 
        ? ridge.points[Parameters.GAP_ANGLE_OFFSET]
        : ridge.points.get(Parameters.GAP_ANGLE_OFFSET);
    } else {
      return ridge.end()!.position;
    }
  }

  private static isWithinGapLimits(end1: SkeletonMinutia, end2: SkeletonMinutia): boolean {
    const distanceSq = end1.position.minus(end2.position).lengthSq();
    
    if (distanceSq <= Integers.sq(Parameters.MAX_RUPTURE_SIZE)) {
      return true;
    }
    
    if (distanceSq > Integers.sq(Parameters.MAX_GAP_SIZE)) {
      return false;
    }
    
    const gapDirection = DoubleAngle.atan(end1.position, end2.position);
    const direction1 = DoubleAngle.atan(
      end1.position,
      SkeletonGapFilter.angleSampleForGapRemoval(end1)
    );
    
    if (
      DoubleAngle.distance(direction1, DoubleAngle.opposite(gapDirection)) >
      Parameters.MAX_GAP_ANGLE
    ) {
      return false;
    }
    
    const direction2 = DoubleAngle.atan(
      end2.position,
      SkeletonGapFilter.angleSampleForGapRemoval(end2)
    );
    
    if (DoubleAngle.distance(direction2, gapDirection) > Parameters.MAX_GAP_ANGLE) {
      return false;
    }
    
    return true;
  }

  static apply(skeleton: Skeleton): void {
    const queue: SkeletonGap[] = [];
    
    for (const end1 of skeleton.minutiae) {
      if (
        end1.ridges.length === 1 &&
        end1.ridges[0].points.length >= Parameters.SHORTEST_JOINED_ENDING
      ) {
        for (const end2 of skeleton.minutiae) {
          const pointsLen = Array.isArray(end2.ridges[0].points) ? end2.ridges[0].points.length : end2.ridges[0].points.length;
          if (
            end2 !== end1 &&
            end2.ridges.length === 1 &&
            end1.ridges[0].end() !== end2 &&
            pointsLen >= Parameters.SHORTEST_JOINED_ENDING &&
            SkeletonGapFilter.isWithinGapLimits(end1, end2)
          ) {
            const gap = new SkeletonGap();
            gap.distance = end1.position.minus(end2.position).lengthSq();
            gap.end1 = end1;
            gap.end2 = end2;
            queue.push(gap);
          }
        }
      }
    }
    
    queue.sort((a, b) => a.compareTo(b));
    
    const shadow = skeleton.shadow();
    
    while (queue.length > 0) {
      const gap = queue.shift()!;
      if (gap.end1.ridges.length === 1 && gap.end2.ridges.length === 1) {
        const line = gap.end1.position.lineTo(gap.end2.position);
        if (!SkeletonGapFilter.isRidgeOverlapping(line, shadow)) {
          SkeletonGapFilter.addGapRidge(shadow, gap, line);
        }
      }
    }
    
    SkeletonKnotFilter.apply(skeleton);
    TransparencySink.current().logSkeleton('removed-gaps', skeleton);
  }
}

