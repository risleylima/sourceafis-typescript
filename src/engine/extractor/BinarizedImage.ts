// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { BlockMap } from '../primitives/BlockMap';
import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { DoubleMatrix } from '../primitives/DoubleMatrix';
import { Parameters } from '../configuration/Parameters';
import { TransparencySink } from '../transparency/TransparencySink';
import { VoteFilter } from './VoteFilter';

export class BinarizedImage {
  static binarize(
    input: DoubleMatrix,
    baseline: DoubleMatrix,
    mask: BooleanMatrix,
    blocks: BlockMap
  ): BooleanMatrix {
    const size = input.size();
    const binarized = new BooleanMatrix(size);
    
    for (const block of blocks.primary.blocks) {
      if (mask.get(block)) {
        const rect = blocks.primary.block(block);
        for (let y = rect.top(); y < rect.bottom(); y++) {
          for (let x = rect.left(); x < rect.right(); x++) {
            if (input.get(x, y) - baseline.get(x, y) > 0) {
              binarized.set(x, y, true);
            }
          }
        }
      }
    }
    
    TransparencySink.current().log('binarized-image', binarized);
    return binarized;
  }

  private static removeCrosses(input: BooleanMatrix): void {
    const size = input.size();
    let any = true;
    
    while (any) {
      any = false;
      for (let y = 0; y < size.y - 1; y++) {
        for (let x = 0; x < size.x - 1; x++) {
          if (
            (input.get(x, y) &&
              input.get(x + 1, y + 1) &&
              !input.get(x, y + 1) &&
              !input.get(x + 1, y)) ||
            (input.get(x, y + 1) &&
              input.get(x + 1, y) &&
              !input.get(x, y) &&
              !input.get(x + 1, y + 1))
          ) {
            input.set(x, y, false);
            input.set(x, y + 1, false);
            input.set(x + 1, y, false);
            input.set(x + 1, y + 1, false);
            any = true;
          }
        }
      }
    }
  }

  static cleanup(binary: BooleanMatrix, mask: BooleanMatrix): void {
    const size = binary.size();
    const inverted = new BooleanMatrix(binary);
    inverted.invert();
    
    const islands = VoteFilter.vote(
      inverted,
      mask,
      Parameters.BINARIZED_VOTE_RADIUS,
      Parameters.BINARIZED_VOTE_MAJORITY,
      Parameters.BINARIZED_VOTE_BORDER_DISTANCE
    );
    
    const holes = VoteFilter.vote(
      binary,
      mask,
      Parameters.BINARIZED_VOTE_RADIUS,
      Parameters.BINARIZED_VOTE_MAJORITY,
      Parameters.BINARIZED_VOTE_BORDER_DISTANCE
    );
    
    for (let y = 0; y < size.y; y++) {
      for (let x = 0; x < size.x; x++) {
        binary.set(x, y, (binary.get(x, y) && !islands.get(x, y)) || holes.get(x, y));
      }
    }
    
    BinarizedImage.removeCrosses(binary);
    TransparencySink.current().log('filtered-binary-image', binary);
  }

  static invert(binary: BooleanMatrix, mask: BooleanMatrix): BooleanMatrix {
    const size = binary.size();
    const inverted = new BooleanMatrix(size);
    
    for (let y = 0; y < size.y; y++) {
      for (let x = 0; x < size.x; x++) {
        inverted.set(x, y, !binary.get(x, y) && mask.get(x, y));
      }
    }
    
    return inverted;
  }
}

