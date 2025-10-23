// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { BlockMap } from '../primitives/BlockMap';
import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { DoubleAngle } from '../primitives/DoubleAngle';
import { DoubleMatrix } from '../primitives/DoubleMatrix';
import { IntPoint } from '../primitives/IntPoint';
import { IntRect } from '../primitives/IntRect';
import { Parameters } from '../configuration/Parameters';
import { TransparencySink } from '../transparency/TransparencySink';

export class OrientedSmoothing {
  private static lines(resolution: number, radius: number, step: number): IntPoint[][] {
    const result: IntPoint[][] = [];
    
    for (let orientationIndex = 0; orientationIndex < resolution; orientationIndex++) {
      const line: IntPoint[] = [];
      line.push(IntPoint.ZERO);
      
      const direction = DoubleAngle.toVector(
        DoubleAngle.fromOrientation(DoubleAngle.bucketCenter(orientationIndex, resolution))
      );
      
      for (let r = radius; r >= 0.5; r /= step) {
        const sample = direction.multiply(r).round();
        if (!line.some((p) => p.equals(sample))) {
          line.push(sample);
          line.push(sample.negate());
        }
      }
      
      result.push(line);
    }
    
    return result;
  }

  private static smooth(
    input: DoubleMatrix,
    orientation: DoubleMatrix,
    mask: BooleanMatrix,
    blocks: BlockMap,
    angle: number,
    lines: IntPoint[][]
  ): DoubleMatrix {
    const output = new DoubleMatrix(input.size());
    
    for (const block of blocks.primary.blocks) {
      if (mask.get(block)) {
        const line =
          lines[
            DoubleAngle.quantize(DoubleAngle.add(orientation.get(block), angle), lines.length)
          ];
        
        for (const linePoint of line) {
          let target = blocks.primary.block(block);
          const source = target.move(linePoint).intersect(new IntRect(blocks.pixels));
          target = source.move(linePoint.negate());
          
          for (let y = target.top(); y < target.bottom(); y++) {
            for (let x = target.left(); x < target.right(); x++) {
              output.add(x, y, input.get(x + linePoint.x, y + linePoint.y));
            }
          }
        }
        
        const blockArea = blocks.primary.block(block);
        for (let y = blockArea.top(); y < blockArea.bottom(); y++) {
          for (let x = blockArea.left(); x < blockArea.right(); x++) {
            output.multiply(x, y, 1.0 / line.length);
          }
        }
      }
    }
    
    return output;
  }

  static parallel(
    input: DoubleMatrix,
    orientation: DoubleMatrix,
    mask: BooleanMatrix,
    blocks: BlockMap
  ): DoubleMatrix {
    const lines = OrientedSmoothing.lines(
      Parameters.PARALLEL_SMOOTHING_RESOLUTION,
      Parameters.PARALLEL_SMOOTHING_RADIUS,
      Parameters.PARALLEL_SMOOTHING_STEP
    );
    
    const smoothed = OrientedSmoothing.smooth(input, orientation, mask, blocks, 0, lines);
    TransparencySink.current().log('parallel-smoothing', smoothed);
    return smoothed;
  }

  static orthogonal(
    input: DoubleMatrix,
    orientation: DoubleMatrix,
    mask: BooleanMatrix,
    blocks: BlockMap
  ): DoubleMatrix {
    const lines = OrientedSmoothing.lines(
      Parameters.ORTHOGONAL_SMOOTHING_RESOLUTION,
      Parameters.ORTHOGONAL_SMOOTHING_RADIUS,
      Parameters.ORTHOGONAL_SMOOTHING_STEP
    );
    
    const smoothed = OrientedSmoothing.smooth(input, orientation, mask, blocks, Math.PI, lines);
    TransparencySink.current().log('orthogonal-smoothing', smoothed);
    return smoothed;
  }
}

