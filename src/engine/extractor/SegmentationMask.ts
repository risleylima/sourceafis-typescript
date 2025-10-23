// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { BlockMap } from '../primitives/BlockMap';
import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { HistogramCube } from '../primitives/HistogramCube';
import { Parameters } from '../configuration/Parameters';
import { TransparencySink } from '../transparency/TransparencySink';
import { AbsoluteContrastMask } from './AbsoluteContrastMask';
import { ClippedContrast } from './ClippedContrast';
import { RelativeContrastMask } from './RelativeContrastMask';
import { VoteFilter } from './VoteFilter';

export class SegmentationMask {
  private static filter(input: BooleanMatrix): BooleanMatrix {
    return VoteFilter.vote(
      input,
      null,
      Parameters.BLOCK_ERRORS_VOTE_RADIUS,
      Parameters.BLOCK_ERRORS_VOTE_MAJORITY,
      Parameters.BLOCK_ERRORS_VOTE_BORDER_DISTANCE
    );
  }

  static compute(blocks: BlockMap, histogram: HistogramCube): BooleanMatrix {
    const contrast = ClippedContrast.compute(blocks, histogram);
    const mask = AbsoluteContrastMask.compute(contrast);
    mask.merge(RelativeContrastMask.compute(contrast, blocks));
    
    TransparencySink.current().log('combined-mask', mask);
    
    mask.merge(SegmentationMask.filter(mask));
    mask.invert();
    mask.merge(SegmentationMask.filter(mask));
    mask.merge(SegmentationMask.filter(mask));
    mask.merge(
      VoteFilter.vote(
        mask,
        null,
        Parameters.MASK_VOTE_RADIUS,
        Parameters.MASK_VOTE_MAJORITY,
        Parameters.MASK_VOTE_BORDER_DISTANCE
      )
    );
    
    TransparencySink.current().log('filtered-mask', mask);
    return mask;
  }

  static pixelwise(mask: BooleanMatrix, blocks: BlockMap): BooleanMatrix {
    const pixelized = new BooleanMatrix(blocks.pixels);
    
    for (const block of blocks.primary.blocks) {
      if (mask.get(block)) {
        for (const pixel of blocks.primary.block(block)) {
          pixelized.set(pixel, true);
        }
      }
    }
    
    TransparencySink.current().log('pixel-mask', pixelized);
    return pixelized;
  }

  private static shrink(mask: BooleanMatrix, amount: number): BooleanMatrix {
    const size = mask.size();
    const shrunk = new BooleanMatrix(size);
    
    for (let y = amount; y < size.y - amount; y++) {
      for (let x = amount; x < size.x - amount; x++) {
        shrunk.set(
          x,
          y,
          mask.get(x, y - amount) &&
            mask.get(x, y + amount) &&
            mask.get(x - amount, y) &&
            mask.get(x + amount, y)
        );
      }
    }
    
    return shrunk;
  }

  static inner(outer: BooleanMatrix): BooleanMatrix {
    const size = outer.size();
    let inner = new BooleanMatrix(size);
    
    for (let y = 1; y < size.y - 1; y++) {
      for (let x = 1; x < size.x - 1; x++) {
        inner.set(x, y, outer.get(x, y));
      }
    }
    
    if (Parameters.INNER_MASK_BORDER_DISTANCE >= 1) {
      inner = SegmentationMask.shrink(inner, 1);
    }
    
    let total = 1;
    for (
      let step = 1;
      total + step <= Parameters.INNER_MASK_BORDER_DISTANCE;
      step *= 2
    ) {
      inner = SegmentationMask.shrink(inner, step);
      total += step;
    }
    
    if (total < Parameters.INNER_MASK_BORDER_DISTANCE) {
      inner = SegmentationMask.shrink(inner, Parameters.INNER_MASK_BORDER_DISTANCE - total);
    }
    
    TransparencySink.current().log('inner-mask', inner);
    return inner;
  }
}

