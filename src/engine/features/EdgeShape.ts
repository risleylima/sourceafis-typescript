// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Integers } from '../primitives/Integers';
import { DoublePoint } from '../primitives/DoublePoint';
import { DoubleAngle } from '../primitives/DoubleAngle';
import { FloatAngle } from '../primitives/FloatAngle';
import { SearchMinutia } from './SearchMinutia';

export class EdgeShape {
  private static readonly POLAR_CACHE_BITS = 8;
  private static readonly POLAR_CACHE_RADIUS = 1 << EdgeShape.POLAR_CACHE_BITS;
  private static POLAR_DISTANCE_CACHE: Int32Array;
  private static POLAR_ANGLE_CACHE: Float32Array;
  
  public readonly length: number;
  public readonly referenceAngle: number;
  public readonly neighborAngle: number;
  
  static {
    EdgeShape.POLAR_DISTANCE_CACHE = new Int32Array(
      Integers.sq(EdgeShape.POLAR_CACHE_RADIUS)
    );
    EdgeShape.POLAR_ANGLE_CACHE = new Float32Array(
      Integers.sq(EdgeShape.POLAR_CACHE_RADIUS)
    );
    
    for (let y = 0; y < EdgeShape.POLAR_CACHE_RADIUS; y++) {
      for (let x = 0; x < EdgeShape.POLAR_CACHE_RADIUS; x++) {
        const idx = y * EdgeShape.POLAR_CACHE_RADIUS + x;
        EdgeShape.POLAR_DISTANCE_CACHE[idx] = Math.round(
          Math.sqrt(Integers.sq(x) + Integers.sq(y))
        );
        if (y > 0 || x > 0) {
          EdgeShape.POLAR_ANGLE_CACHE[idx] = DoubleAngle.atan(new DoublePoint(x, y));
        } else {
          EdgeShape.POLAR_ANGLE_CACHE[idx] = 0;
        }
      }
    }
  }
  
  constructor(length: number, referenceAngle: number, neighborAngle: number);
  constructor(reference: SearchMinutia, neighbor: SearchMinutia);
  constructor(
    lengthOrReference: number | SearchMinutia,
    referenceAngleOrNeighbor: number | SearchMinutia,
    neighborAngle?: number
  ) {
    if (typeof lengthOrReference === 'number') {
      this.length = lengthOrReference;
      this.referenceAngle = referenceAngleOrNeighbor as number;
      this.neighborAngle = neighborAngle!;
    } else {
      const reference = lengthOrReference;
      const neighbor = referenceAngleOrNeighbor as SearchMinutia;
      
      let quadrant = 0;
      let x = neighbor.x - reference.x;
      let y = neighbor.y - reference.y;
      
      if (y < 0) {
        x = -x;
        y = -y;
        quadrant = FloatAngle.PI;
      }
      if (x < 0) {
        const tmp = -x;
        x = y;
        y = tmp;
        quadrant += FloatAngle.HALF_PI;
      }
      
      const shift = 32 - Math.clz32((x | y) >>> EdgeShape.POLAR_CACHE_BITS);
      const offset = (y >> shift) * EdgeShape.POLAR_CACHE_RADIUS + (x >> shift);
      
      this.length = EdgeShape.POLAR_DISTANCE_CACHE[offset] << shift;
      const angle = EdgeShape.POLAR_ANGLE_CACHE[offset] + quadrant;
      this.referenceAngle = FloatAngle.difference(reference.direction, angle);
      this.neighborAngle = FloatAngle.difference(neighbor.direction, FloatAngle.opposite(angle));
    }
  }
}

