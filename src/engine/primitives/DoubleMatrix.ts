// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from './IntPoint';

export class DoubleMatrix {
  public readonly width: number;
  public readonly height: number;
  private readonly cells: Float64Array;
  
  constructor(width: number, height: number);
  constructor(size: IntPoint);
  constructor(widthOrSize: number | IntPoint, height?: number) {
    if (widthOrSize instanceof IntPoint) {
      this.width = widthOrSize.x;
      this.height = widthOrSize.y;
    } else {
      this.width = widthOrSize;
      this.height = height!;
    }
    this.cells = new Float64Array(this.width * this.height);
  }
  
  size(): IntPoint {
    return new IntPoint(this.width, this.height);
  }
  
  get(x: number, y: number): number;
  get(at: IntPoint): number;
  get(xOrAt: number | IntPoint, y?: number): number {
    if (xOrAt instanceof IntPoint) {
      return this.get(xOrAt.x, xOrAt.y);
    }
    return this.cells[this.offset(xOrAt, y!)];
  }
  
  set(x: number, y: number, value: number): void;
  set(at: IntPoint, value: number): void;
  set(xOrAt: number | IntPoint, yOrValue: number, value?: number): void {
    if (xOrAt instanceof IntPoint) {
      this.set(xOrAt.x, xOrAt.y, yOrValue);
    } else {
      this.cells[this.offset(xOrAt, yOrValue)] = value!;
    }
  }
  
  add(x: number, y: number, value: number): void;
  add(at: IntPoint, value: number): void;
  add(xOrAt: number | IntPoint, yOrValue: number, value?: number): void {
    if (xOrAt instanceof IntPoint) {
      this.add(xOrAt.x, xOrAt.y, yOrValue);
    } else {
      this.cells[this.offset(xOrAt, yOrValue)] += value!;
    }
  }
  
  multiply(x: number, y: number, value: number): void;
  multiply(at: IntPoint, value: number): void;
  multiply(xOrAt: number | IntPoint, yOrValue: number, value?: number): void {
    if (xOrAt instanceof IntPoint) {
      this.multiply(xOrAt.x, xOrAt.y, yOrValue);
    } else {
      this.cells[this.offset(xOrAt, yOrValue)] *= value!;
    }
  }
  
  private offset(x: number, y: number): number {
    return y * this.width + x;
  }
}

