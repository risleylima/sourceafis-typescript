// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { BlockMap } from '../primitives/BlockMap';
import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { DoubleMatrix } from '../primitives/DoubleMatrix';
import { Doubles } from '../primitives/Doubles';
import { HistogramCube } from '../primitives/HistogramCube';
import { Parameters } from '../configuration/Parameters';
import { TransparencySink } from '../transparency/TransparencySink';

export class ImageEqualization {
  static equalize(
    blocks: BlockMap,
    image: DoubleMatrix,
    histogram: HistogramCube,
    blockMask: BooleanMatrix
  ): DoubleMatrix {
    const rangeMin = -1;
    const rangeMax = 1;
    const rangeSize = rangeMax - rangeMin;
    const widthMax = (rangeSize / 256) * Parameters.MAX_EQUALIZATION_SCALING;
    const widthMin = (rangeSize / 256) * Parameters.MIN_EQUALIZATION_SCALING;
    
    const limitedMin: number[] = [];
    const limitedMax: number[] = [];
    const dequantized: number[] = [];
    
    for (let i = 0; i < histogram.bins; i++) {
      limitedMin[i] = Math.max(
        i * widthMin + rangeMin,
        rangeMax - (histogram.bins - 1 - i) * widthMax
      );
      limitedMax[i] = Math.min(
        i * widthMax + rangeMin,
        rangeMax - (histogram.bins - 1 - i) * widthMin
      );
      dequantized[i] = i / (histogram.bins - 1);
    }
    
    const mappings = new Map<string, number[]>();
    
    for (const corner of blocks.secondary.blocks) {
      const mapping: number[] = new Array(histogram.bins);
      mappings.set(`${corner.x},${corner.y}`, mapping);
      
      if (
        blockMask.get(corner, false) ||
        blockMask.get(corner.x - 1, corner.y, false) ||
        blockMask.get(corner.x, corner.y - 1, false) ||
        blockMask.get(corner.x - 1, corner.y - 1, false)
      ) {
        const step = rangeSize / histogram.sum(corner);
        let top = rangeMin;
        
        for (let i = 0; i < histogram.bins; i++) {
          const band = histogram.get(corner, i) * step;
          let equalized = top + dequantized[i] * band;
          top += band;
          
          if (equalized < limitedMin[i]) {
            equalized = limitedMin[i];
          }
          if (equalized > limitedMax[i]) {
            equalized = limitedMax[i];
          }
          mapping[i] = equalized;
        }
      }
    }
    
    const result = new DoubleMatrix(blocks.pixels);
    
    for (const block of blocks.primary.blocks) {
      const area = blocks.primary.block(block);
      
      if (blockMask.get(block)) {
        const topleft = mappings.get(`${block.x},${block.y}`)!;
        const topright = mappings.get(`${block.x + 1},${block.y}`)!;
        const bottomleft = mappings.get(`${block.x},${block.y + 1}`)!;
        const bottomright = mappings.get(`${block.x + 1},${block.y + 1}`)!;
        
        for (let y = area.top(); y < area.bottom(); y++) {
          for (let x = area.left(); x < area.right(); x++) {
            const depth = histogram.constrain(Math.floor(image.get(x, y) * histogram.bins));
            const rx = (x - area.x + 0.5) / area.width;
            const ry = (y - area.y + 0.5) / area.height;
            result.set(
              x,
              y,
              Doubles.interpolate(
                bottomleft[depth],
                bottomright[depth],
                topleft[depth],
                topright[depth],
                rx,
                ry
              )
            );
          }
        }
      } else {
        for (let y = area.top(); y < area.bottom(); y++) {
          for (let x = area.left(); x < area.right(); x++) {
            result.set(x, y, -1);
          }
        }
      }
    }
    
    TransparencySink.current().log('equalized-image', result);
    return result;
  }
}

