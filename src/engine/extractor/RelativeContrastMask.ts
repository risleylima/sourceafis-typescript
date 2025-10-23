// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { BlockMap } from '../primitives/BlockMap';
import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { DoubleMatrix } from '../primitives/DoubleMatrix';
import { Parameters } from '../configuration/Parameters';
import { TransparencySink } from '../transparency/TransparencySink';

export class RelativeContrastMask {
  static compute(contrast: DoubleMatrix, blocks: BlockMap): BooleanMatrix {
    const sortedContrast: number[] = [];
    
    for (const block of contrast.size()) {
      sortedContrast.push(contrast.get(block));
    }
    
    sortedContrast.sort((a, b) => b - a); // Descending order
    
    const pixelsPerBlock = blocks.pixels.area() / blocks.primary.blocks.area();
    const sampleCount = Math.min(
      sortedContrast.length,
      Math.floor(Parameters.RELATIVE_CONTRAST_SAMPLE / pixelsPerBlock)
    );
    const consideredBlocks = Math.max(
      Math.round(sampleCount * Parameters.RELATIVE_CONTRAST_PERCENTILE),
      1
    );
    
    const averageContrast =
      sortedContrast.slice(0, consideredBlocks).reduce((sum, n) => sum + n, 0) /
      consideredBlocks;
    
    const limit = averageContrast * Parameters.MIN_RELATIVE_CONTRAST;
    const result = new BooleanMatrix(blocks.primary.blocks);
    
    for (const block of blocks.primary.blocks) {
      if (contrast.get(block) < limit) {
        result.set(block, true);
      }
    }
    
    TransparencySink.current().log('relative-contrast-mask', result);
    return result;
  }
}

