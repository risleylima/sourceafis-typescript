// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FeatureMinutia } from '../../features/FeatureMinutia';
import { Parameters } from '../../configuration/Parameters';

export class TopMinutiaeFilter {
  static apply(minutiae: FeatureMinutia[]): FeatureMinutia[] {
    if (minutiae.length <= Parameters.MAX_MINUTIAE) {
      return minutiae;
    }
    
    // Ordena por densidade local (distância ao N-ésimo vizinho mais próximo)
    const sorted = minutiae
      .map((minutia) => {
        const distances = minutiae
          .map((neighbor) => minutia.position.minus(neighbor.position).lengthSq())
          .sort((a, b) => a - b);
        
        const neighborDistance =
          distances.length > Parameters.SORT_BY_NEIGHBOR
            ? distances[Parameters.SORT_BY_NEIGHBOR]
            : Number.MAX_SAFE_INTEGER;
        
        return { minutia, neighborDistance };
      })
      .sort((a, b) => b.neighborDistance - a.neighborDistance)
      .slice(0, Parameters.MAX_MINUTIAE)
      .map((item) => item.minutia);
    
    return sorted;
  }
}

