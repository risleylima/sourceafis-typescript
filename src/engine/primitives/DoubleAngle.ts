// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { DoublePoint } from './DoublePoint';
import { IntPoint } from './IntPoint';

export class DoubleAngle {
  static readonly PI2 = 2 * Math.PI;
  static readonly INV_PI2 = 1.0 / DoubleAngle.PI2;
  static readonly HALF_PI = 0.5 * Math.PI;
  
  static toVector(angle: number): DoublePoint {
    return new DoublePoint(Math.cos(angle), Math.sin(angle));
  }
  
  static atan(vector: DoublePoint): number;
  static atan(vector: IntPoint): number;
  static atan(center: IntPoint, point: IntPoint): number;
  static atan(...args: any[]): number {
    if (args.length === 1) {
      const vector = args[0];
      if (vector instanceof IntPoint) {
        return DoubleAngle.atan(vector.toDouble());
      }
      const angle = Math.atan2(vector.y, vector.x);
      return angle >= 0 ? angle : angle + DoubleAngle.PI2;
    } else {
      const [center, point] = args;
      return DoubleAngle.atan(point.minus(center));
    }
  }
  
  static toOrientation(angle: number): number {
    return angle < Math.PI ? 2 * angle : 2 * (angle - Math.PI);
  }
  
  static fromOrientation(angle: number): number {
    return 0.5 * angle;
  }
  
  static add(start: number, delta: number): number {
    const angle = start + delta;
    return angle < DoubleAngle.PI2 ? angle : angle - DoubleAngle.PI2;
  }
  
  static bucketCenter(bucket: number, resolution: number): number {
    return DoubleAngle.PI2 * (2 * bucket + 1) / (2 * resolution);
  }
  
  static quantize(angle: number, resolution: number): number {
    const result = Math.floor(angle * DoubleAngle.INV_PI2 * resolution);
    if (result < 0) {
      return 0;
    } else if (result >= resolution) {
      return resolution - 1;
    } else {
      return result;
    }
  }
  
  static opposite(angle: number): number {
    return angle < Math.PI ? angle + Math.PI : angle - Math.PI;
  }
  
  static distance(first: number, second: number): number {
    const delta = Math.abs(first - second);
    return delta <= Math.PI ? delta : DoubleAngle.PI2 - delta;
  }
  
  static difference(first: number, second: number): number {
    const angle = first - second;
    return angle >= 0 ? angle : angle + DoubleAngle.PI2;
  }
  
  static complementary(angle: number): number {
    const complement = DoubleAngle.PI2 - angle;
    return complement < DoubleAngle.PI2 ? complement : complement - DoubleAngle.PI2;
  }
  
  static normalized(angle: number): boolean {
    return angle >= 0 && angle < DoubleAngle.PI2;
  }
}

