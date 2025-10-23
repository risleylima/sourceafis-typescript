// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { BlockMap } from '../primitives/BlockMap';
import { DoubleMatrix } from '../primitives/DoubleMatrix';
import { HistogramCube } from '../primitives/HistogramCube';
import { Parameters } from '../configuration/Parameters';
import { TransparencySink } from '../transparency/TransparencySink';

export class ClippedContrast {
  static compute(blocks: BlockMap, histogram: HistogramCube): DoubleMatrix {
    const result = new DoubleMatrix(blocks.primary.blocks);
    
    for (const block of blocks.primary.blocks) {
      const volume = histogram.sum(block);
      const clipLimit = Math.round(volume * Parameters.CLIPPED_CONTRAST);
      
      let accumulator = 0;
      let lowerBound = histogram.bins - 1;
      for (let i = 0; i < histogram.bins; i++) {
        accumulator += histogram.get(block, i);
        if (accumulator > clipLimit) {
          lowerBound = i;
          break;
        }
      }
      
      accumulator = 0;
      let upperBound = 0;
      for (let i = histogram.bins - 1; i >= 0; i--) {
        accumulator += histogram.get(block, i);
        if (accumulator > clipLimit) {
          upperBound = i;
          break;
        }
      }
      
      result.set(block, (upperBound - lowerBound) * (1.0 / (histogram.bins - 1)));
    }
    
    TransparencySink.current().log('contrast', result);
    return result;
  }
}

