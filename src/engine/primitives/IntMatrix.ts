// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from './IntPoint';

export class IntMatrix {
  public readonly width: number;
  public readonly height: number;
  private readonly array: number[];
  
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
    this.array = new Array(this.width * this.height).fill(0);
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
    return this.array[this.offset(xOrAt, y!)];
  }
  
  set(x: number, y: number, value: number): void;
  set(at: IntPoint, value: number): void;
  set(xOrAt: number | IntPoint, yOrValue: number, value?: number): void {
    if (xOrAt instanceof IntPoint) {
      this.set(xOrAt.x, xOrAt.y, yOrValue);
    } else {
      this.array[this.offset(xOrAt, yOrValue)] = value!;
    }
  }
  
  private offset(x: number, y: number): number {
    return y * this.width + x;
  }
}

