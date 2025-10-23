// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from './IntPoint';

export class BooleanMatrix {
  public readonly width: number;
  public readonly height: number;
  private readonly cells: Uint8Array;
  
  constructor(width: number, height: number);
  constructor(size: IntPoint);
  constructor(other: BooleanMatrix);
  constructor(widthOrSizeOrOther: number | IntPoint | BooleanMatrix, height?: number) {
    if (widthOrSizeOrOther instanceof BooleanMatrix) {
      this.width = widthOrSizeOrOther.width;
      this.height = widthOrSizeOrOther.height;
      this.cells = new Uint8Array(widthOrSizeOrOther.cells);
    } else if (widthOrSizeOrOther instanceof IntPoint) {
      this.width = widthOrSizeOrOther.x;
      this.height = widthOrSizeOrOther.y;
      this.cells = new Uint8Array(this.width * this.height);
    } else {
      this.width = widthOrSizeOrOther;
      this.height = height!;
      this.cells = new Uint8Array(this.width * this.height);
    }
  }
  
  size(): IntPoint {
    return new IntPoint(this.width, this.height);
  }
  
  get(x: number, y: number, fallback?: boolean): boolean;
  get(at: IntPoint, fallback?: boolean): boolean;
  get(xOrAt: number | IntPoint, yOrFallback?: number | boolean, fallback?: boolean): boolean {
    if (xOrAt instanceof IntPoint) {
      if (typeof yOrFallback === 'boolean') {
        return this.get(xOrAt.x, xOrAt.y, yOrFallback);
      }
      return this.get(xOrAt.x, xOrAt.y);
    }
    
    const x = xOrAt;
    const y = yOrFallback as number;
    
    if (fallback !== undefined) {
      if (x < 0 || y < 0 || x >= this.width || y >= this.height) {
        return fallback;
      }
    }
    
    return this.cells[this.offset(x, y)] !== 0;
  }
  
  set(x: number, y: number, value: boolean): void;
  set(at: IntPoint, value: boolean): void;
  set(xOrAt: number | IntPoint, yOrValue: number | boolean, value?: boolean): void {
    if (xOrAt instanceof IntPoint) {
      this.set(xOrAt.x, xOrAt.y, yOrValue as boolean);
    } else {
      this.cells[this.offset(xOrAt, yOrValue as number)] = value ? 1 : 0;
    }
  }
  
  invert(): void {
    for (let i = 0; i < this.cells.length; i++) {
      this.cells[i] = this.cells[i] ? 0 : 1;
    }
  }
  
  merge(other: BooleanMatrix): void {
    if (other.width !== this.width || other.height !== this.height) {
      throw new Error('Matrix dimensions do not match');
    }
    for (let i = 0; i < this.cells.length; i++) {
      this.cells[i] = this.cells[i] | other.cells[i];
    }
  }
  
  private offset(x: number, y: number): number {
    return y * this.width + x;
  }
}

