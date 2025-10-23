// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { BlockMap } from '../primitives/BlockMap';
import { DoubleMatrix } from '../primitives/DoubleMatrix';
import { HistogramCube } from '../primitives/HistogramCube';
import { IntPoint } from '../primitives/IntPoint';
import { Parameters } from '../configuration/Parameters';
import { TransparencySink } from '../transparency/TransparencySink';

export class LocalHistograms {
  static create(blocks: BlockMap, image: DoubleMatrix): HistogramCube {
    const histogram = new HistogramCube(blocks.primary.blocks, Parameters.HISTOGRAM_DEPTH);

    for (const block of blocks.primary.blocks) {
      const area = blocks.primary.block(block);
      for (let y = area.top(); y < area.bottom(); y++) {
        for (let x = area.left(); x < area.right(); x++) {
          const depth = Math.floor(image.get(x, y) * histogram.bins);
          histogram.increment(block, histogram.constrain(depth));
        }
      }
    }

    TransparencySink.current().log('histogram', histogram);
    return histogram;
  }

  static smooth(blocks: BlockMap, input: HistogramCube): HistogramCube {
    const blocksAround = [
      new IntPoint(0, 0),
      new IntPoint(-1, 0),
      new IntPoint(0, -1),
      new IntPoint(-1, -1)
    ];

    const output = new HistogramCube(blocks.secondary.blocks, input.bins);

    for (const corner of blocks.secondary.blocks) {
      for (const relative of blocksAround) {
        const block = corner.plus(relative);
        if (blocks.primary.blocks.contains(block)) {
          for (let i = 0; i < input.bins; i++) {
            output.add(corner, i, input.get(block, i));
          }
        }
      }
    }

    TransparencySink.current().log('smoothed-histogram', output);
    return output;
  }
}

