// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Skeleton } from '../../features/Skeleton';
import { SkeletonDotFilter } from './SkeletonDotFilter';

export class SkeletonKnotFilter {
  static apply(skeleton: Skeleton): void {
    for (const minutia of skeleton.minutiae) {
      if (
        minutia.ridges.length === 2 &&
        minutia.ridges[0].reversed !== minutia.ridges[1]
      ) {
        let extended = minutia.ridges[0].reversed;
        let removed = minutia.ridges[1];
        
        if (extended.points.length < removed.points.length) {
          const tmp = extended;
          extended = removed;
          removed = tmp;
          extended = extended.reversed;
          removed = removed.reversed;
        }
        
        // Remove último ponto de extended
        if (Array.isArray(extended.points)) {
          extended.points.splice(extended.points.length - 1, 1);
        } else {
          extended.points.pop();
        }
        
        // Adiciona pontos de removed
        for (const point of removed.points) {
          extended.points.push(point);
        }
        
        extended.end(removed.end()!);
        removed.detach();
      }
    }
    
    SkeletonDotFilter.apply(skeleton);
  }
}

