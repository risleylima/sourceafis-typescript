// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { DoubleAngle } from './DoubleAngle';

export class FloatAngle {
  static readonly PI2 = DoubleAngle.PI2;
  static readonly PI = Math.PI;
  static readonly HALF_PI = DoubleAngle.HALF_PI;
  
  static add(start: number, delta: number): number {
    const angle = start + delta;
    return angle < FloatAngle.PI2 ? angle : angle - FloatAngle.PI2;
  }
  
  static difference(first: number, second: number): number {
    const angle = first - second;
    return angle >= 0 ? angle : angle + FloatAngle.PI2;
  }
  
  static distance(first: number, second: number): number {
    const delta = Math.abs(first - second);
    return delta <= FloatAngle.PI ? delta : FloatAngle.PI2 - delta;
  }
  
  static opposite(angle: number): number {
    return angle < FloatAngle.PI ? angle + FloatAngle.PI : angle - FloatAngle.PI;
  }
  
  static complementary(angle: number): number {
    const complement = FloatAngle.PI2 - angle;
    return complement < FloatAngle.PI2 ? complement : complement - FloatAngle.PI2;
  }
  
  static normalized(angle: number): boolean {
    return angle >= 0 && angle < FloatAngle.PI2;
  }
}

