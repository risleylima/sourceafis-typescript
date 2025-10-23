// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from './IntPoint';

export class DoublePoint {
  static readonly ZERO = new DoublePoint(0, 0);
  
  constructor(
    public readonly x: number,
    public readonly y: number
  ) {}
  
  add(other: DoublePoint): DoublePoint {
    return new DoublePoint(this.x + other.x, this.y + other.y);
  }
  
  negate(): DoublePoint {
    return new DoublePoint(-this.x, -this.y);
  }
  
  multiply(factor: number): DoublePoint {
    return new DoublePoint(factor * this.x, factor * this.y);
  }
  
  round(): IntPoint {
    return new IntPoint(Math.round(this.x), Math.round(this.y));
  }
}

