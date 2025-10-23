// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Skeleton } from '../../features/Skeleton';
import { SkeletonRidge } from '../../features/SkeletonRidge';
import { Parameters } from '../../configuration/Parameters';
import { TransparencySink } from '../../transparency/TransparencySink';
import { SkeletonKnotFilter } from './SkeletonKnotFilter';

export class SkeletonPoreFilter {
  static apply(skeleton: Skeleton): void {
    for (const minutia of skeleton.minutiae) {
      if (minutia.ridges.length === 3) {
        for (let exit = 0; exit < 3; exit++) {
          const exitRidge = minutia.ridges[exit];
          const arm1 = minutia.ridges[(exit + 1) % 3];
          const arm2 = minutia.ridges[(exit + 2) % 3];
          
          const arm1End = arm1.end();
          const arm2End = arm2.end();
          const exitEnd = exitRidge.end();
          
          if (
            arm1End === arm2End &&
            exitEnd !== arm1End &&
            arm1End !== minutia &&
            exitEnd !== minutia
          ) {
            const end = arm1End!;
            const arm1Len = Array.isArray(arm1.points) ? arm1.points.length : arm1.points.length;
            const arm2Len = Array.isArray(arm2.points) ? arm2.points.length : arm2.points.length;
            
            if (
              end.ridges.length === 3 &&
              arm1Len <= Parameters.MAX_PORE_ARM &&
              arm2Len <= Parameters.MAX_PORE_ARM
            ) {
              arm1.detach();
              arm2.detach();
              
              const merged = new SkeletonRidge();
              merged.start(minutia);
              merged.end(end);
              
              for (const point of minutia.position.lineTo(end.position)) {
                merged.points.push(point);
              }
            }
            break;
          }
        }
      }
    }
    
    SkeletonKnotFilter.apply(skeleton);
    TransparencySink.current().logSkeleton('removed-pores', skeleton);
  }
}

