// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from '../primitives/IntPoint';
import { MemoryEstimates } from '../primitives/MemoryEstimates';
import { SearchMinutia } from '../features/SearchMinutia';
import { NeighborEdge } from '../features/NeighborEdge';
import { FeatureTemplate } from './FeatureTemplate';
import { TransparencySink } from '../transparency/TransparencySink';

export class SearchTemplate {
  public static readonly EMPTY = new SearchTemplate();
  
  public readonly width: number;  // short equivalent in TypeScript
  public readonly height: number; // short equivalent in TypeScript
  public readonly minutiae: SearchMinutia[];
  public readonly edges: NeighborEdge[][];
  
  public constructor();
  public constructor(features: FeatureTemplate);
  public constructor(features?: FeatureTemplate) {
    if (!features) {
      this.width = 1;
      this.height = 1;
      this.minutiae = [];
      this.edges = [];
    } else {
      const PRIME = 1610612741;
      
      this.width = features.size.x;
      this.height = features.size.y;
      
      this.minutiae = features.minutiae
        .map(m => new SearchMinutia(m))
        .sort((a, b) => {
          const hashA = ((a.x * PRIME) + a.y) * PRIME;
          const hashB = ((b.x * PRIME) + b.y) * PRIME;
          if (hashA !== hashB) return hashA - hashB;
          if (a.x !== b.x) return a.x - b.x;
          if (a.y !== b.y) return a.y - b.y;
          if (a.direction !== b.direction) return a.direction - b.direction;
          return a.type.localeCompare(b.type);
        });
      
      // https://sourceafis.machinezoo.com/transparency/shuffled-minutiae
      TransparencySink.current().logWithSupplier("shuffled-minutiae", () => this.features());
      this.edges = NeighborEdge.buildTable(this.minutiae);
      // https://sourceafis.machinezoo.com/transparency/edge-table
      TransparencySink.current().logEdgeTable(this.edges);
    }
  }
  
  features(): FeatureTemplate {
    return new FeatureTemplate(
      new IntPoint(this.width, this.height),
      this.minutiae.map(m => m.feature())
    );
  }
  
  memory(): number {
    return MemoryEstimates.object(2 * 2 + 2 * MemoryEstimates.REFERENCE, MemoryEstimates.REFERENCE) // 2 * Short.BYTES equivalent
      + MemoryEstimates.array(MemoryEstimates.REFERENCE, this.minutiae.length)
      + this.minutiae.length * SearchMinutia.memory()
      + MemoryEstimates.array(MemoryEstimates.REFERENCE, this.edges.length)
      + this.edges.reduce((sum, edgeArray) => 
          sum + MemoryEstimates.array(MemoryEstimates.REFERENCE, edgeArray.length)
            + edgeArray.length * NeighborEdge.memory(),
          0
        );
  }
}

