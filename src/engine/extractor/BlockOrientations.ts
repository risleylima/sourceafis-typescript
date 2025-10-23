// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { BlockMap } from '../primitives/BlockMap';
import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { DoubleAngle } from '../primitives/DoubleAngle';
import { DoubleMatrix } from '../primitives/DoubleMatrix';
import { DoublePointMatrix } from '../primitives/DoublePointMatrix';
import { IntRect } from '../primitives/IntRect';
import { Parameters } from '../configuration/Parameters';
import { TransparencySink } from '../transparency/TransparencySink';
import { PixelwiseOrientations } from './PixelwiseOrientations';

export class BlockOrientations {
  private static aggregate(
    orientation: DoublePointMatrix,
    blocks: BlockMap,
    mask: BooleanMatrix
  ): DoublePointMatrix {
    const sums = new DoublePointMatrix(blocks.primary.blocks);
    
    for (const block of blocks.primary.blocks) {
      if (mask.get(block)) {
        const area = blocks.primary.block(block);
        for (let y = area.top(); y < area.bottom(); y++) {
          for (let x = area.left(); x < area.right(); x++) {
            sums.add(block, orientation.get(x, y));
          }
        }
      }
    }
    
    TransparencySink.current().log('block-orientation', sums);
    return sums;
  }

  private static smooth(
    orientation: DoublePointMatrix,
    mask: BooleanMatrix
  ): DoublePointMatrix {
    const size = mask.size();
    const smoothed = new DoublePointMatrix(size);
    
    for (const block of size) {
      if (mask.get(block)) {
        const neighbors = IntRect.around(block, Parameters.ORIENTATION_SMOOTHING_RADIUS)
          .intersect(new IntRect(size));
        
        for (let ny = neighbors.top(); ny < neighbors.bottom(); ny++) {
          for (let nx = neighbors.left(); nx < neighbors.right(); nx++) {
            if (mask.get(nx, ny)) {
              smoothed.add(block, orientation.get(nx, ny));
            }
          }
        }
      }
    }
    
    TransparencySink.current().log('smoothed-orientation', smoothed);
    return smoothed;
  }

  private static angles(vectors: DoublePointMatrix, mask: BooleanMatrix): DoubleMatrix {
    const size = mask.size();
    const angles = new DoubleMatrix(size);
    
    for (const block of size) {
      if (mask.get(block)) {
        angles.set(block, DoubleAngle.atan(vectors.get(block)));
      }
    }
    
    return angles;
  }

  static compute(
    image: DoubleMatrix,
    mask: BooleanMatrix,
    blocks: BlockMap
  ): DoubleMatrix {
    const accumulated = PixelwiseOrientations.compute(image, mask, blocks);
    const byBlock = BlockOrientations.aggregate(accumulated, blocks, mask);
    const smooth = BlockOrientations.smooth(byBlock, mask);
    return BlockOrientations.angles(smooth, mask);
  }
}