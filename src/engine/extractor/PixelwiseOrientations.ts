// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { BlockMap } from '../primitives/BlockMap';
import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { DoubleAngle } from '../primitives/DoubleAngle';
import { DoubleMatrix } from '../primitives/DoubleMatrix';
import { DoublePoint } from '../primitives/DoublePoint';
import { DoublePointMatrix } from '../primitives/DoublePointMatrix';
import { Doubles } from '../primitives/Doubles';
import { IntPoint } from '../primitives/IntPoint';
import { IntRange } from '../primitives/IntRange';
import { Parameters } from '../configuration/Parameters';
import { TransparencySink } from '../transparency/TransparencySink';

interface ConsideredOrientation {
  offset: IntPoint;
  orientation: DoublePoint;
}

class OrientationRandom {
  private static readonly PRIME = 1610612741n; // BigInt
  private static readonly BITS = 30;
  private static readonly MASK = (1n << BigInt(OrientationRandom.BITS)) - 1n; // BigInt
  private static readonly SCALING = 1.0 / (1 << OrientationRandom.BITS);
  private state: bigint = OrientationRandom.PRIME * OrientationRandom.PRIME * OrientationRandom.PRIME;
  
  next(): number {
    this.state *= OrientationRandom.PRIME;
    return ((Number(this.state & OrientationRandom.MASK)) + 0.5) * OrientationRandom.SCALING;
  }
}

export class PixelwiseOrientations {
  private static plan(): ConsideredOrientation[][] {
    const random = new OrientationRandom();
    const splits: ConsideredOrientation[][] = [];
    
    for (let i = 0; i < Parameters.ORIENTATION_SPLIT; i++) {
      const orientations: ConsideredOrientation[] = [];
      
      for (let j = 0; j < Parameters.ORIENTATIONS_CHECKED; j++) {
        const sample: ConsideredOrientation = {
          offset: IntPoint.ZERO,
          orientation: DoublePoint.ZERO
        };
        
        do {
          const angle = random.next() * Math.PI;
          const distance = Doubles.interpolateExponential(Parameters.MIN_ORIENTATION_RADIUS, Parameters.MAX_ORIENTATION_RADIUS, random.next());
          sample.offset = DoubleAngle.toVector(angle).multiply(distance).round();
        } while (sample.offset.equals(IntPoint.ZERO) || sample.offset.y < 0 || orientations.slice(0, j).some(o => o.offset.equals(sample.offset)));
        
        sample.orientation = DoubleAngle.toVector(DoubleAngle.add(DoubleAngle.toOrientation(DoubleAngle.atan(sample.offset.toDouble())), Math.PI));
        orientations.push(sample);
      }
      
      splits.push(orientations);
    }
    
    return splits;
  }

  private static maskRange(mask: BooleanMatrix, y: number): IntRange {
    let first = -1;
    let last = -1;
    
    for (let x = 0; x < mask.width; x++) {
      if (mask.get(x, y)) {
        last = x;
        if (first < 0) {
          first = x;
        }
      }
    }
    
    if (first >= 0) {
      return new IntRange(first, last + 1);
    } else {
      return IntRange.ZERO;
    }
  }

  static compute(
    input: DoubleMatrix,
    mask: BooleanMatrix,
    blocks: BlockMap
  ): DoublePointMatrix {
    const neighbors = PixelwiseOrientations.plan();
    const orientation = new DoublePointMatrix(input.size());
    
    for (let blockY = 0; blockY < blocks.primary.blocks.y; blockY++) {
      const maskRange = PixelwiseOrientations.maskRange(mask, blockY);
      
      if (maskRange.length() > 0) {
        const validXRange = new IntRange(
          blocks.primary.block(maskRange.start, blockY).left(),
          blocks.primary.block(maskRange.end - 1, blockY).right()
        );
        
        for (
          let y = blocks.primary.block(0, blockY).top();
          y < blocks.primary.block(0, blockY).bottom();
          y++
        ) {
          for (const neighbor of neighbors[y % neighbors.length]) {
            const radius = Math.max(Math.abs(neighbor.offset.x), Math.abs(neighbor.offset.y));
            
            if (y - radius >= 0 && y + radius < input.height) {
              const xRange = new IntRange(
                Math.max(radius, validXRange.start),
                Math.min(input.width - radius, validXRange.end)
              );
              
              for (let x = xRange.start; x < xRange.end; x++) {
                const before = input.get(x - neighbor.offset.x, y - neighbor.offset.y);
                const at = input.get(x, y);
                const after = input.get(x + neighbor.offset.x, y + neighbor.offset.y);
                const strength = at - Math.max(before, after);
                
                if (strength > 0) {
                  orientation.add(x, y, neighbor.orientation.multiply(strength));
                }
              }
            }
          }
        }
      }
    }
    
    TransparencySink.current().log('pixelwise-orientation', orientation);
    return orientation;
  }
}