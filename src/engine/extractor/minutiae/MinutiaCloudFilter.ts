// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FeatureMinutia } from '../../features/FeatureMinutia';
import { Integers } from '../../primitives/Integers';
import { Parameters } from '../../configuration/Parameters';

export class MinutiaCloudFilter {
  static apply(minutiae: FeatureMinutia[]): void {
    const radiusSq = Integers.sq(Parameters.MINUTIA_CLOUD_RADIUS);
    
    const toRemove = minutiae.filter((minutia) => {
      const neighbors = minutiae.filter(
        (neighbor) =>
          neighbor.position.minus(minutia.position).lengthSq() <= radiusSq
      );
      return Parameters.MAX_CLOUD_SIZE < neighbors.length - 1;
    });
    
    for (const minutia of toRemove) {
      const index = minutiae.indexOf(minutia);
      if (index > -1) {
        minutiae.splice(index, 1);
      }
    }
  }
}

