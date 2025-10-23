// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

export class Integers {
  static sq(value: number): number {
    return value * value;
  }

  static roundUpDiv(dividend: number, divisor: number): number {
    return Math.floor((dividend + divisor - 1) / divisor);
  }
}
