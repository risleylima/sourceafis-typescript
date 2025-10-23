// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from './IntPoint';
import { DoublePoint } from './DoublePoint';

export class DoublePointMatrix {
  public readonly width: number;
  public readonly height: number;
  private readonly vectors: Float64Array;
  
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
    this.vectors = new Float64Array(2 * this.width * this.height);
  }
  
  size(): IntPoint {
    return new IntPoint(this.width, this.height);
  }
  
  get(x: number, y: number): DoublePoint;
  get(at: IntPoint): DoublePoint;
  get(xOrAt: number | IntPoint, y?: number): DoublePoint {
    if (xOrAt instanceof IntPoint) {
      return this.get(xOrAt.x, xOrAt.y);
    }
    const i = this.offset(xOrAt, y!);
    return new DoublePoint(this.vectors[i], this.vectors[i + 1]);
  }
  
  set(x: number, y: number, px: number, py: number): void;
  set(x: number, y: number, point: DoublePoint): void;
  set(at: IntPoint, point: DoublePoint): void;
  set(xOrAt: number | IntPoint, yOrPoint: number | DoublePoint, pxOrUndefined?: number | DoublePoint, py?: number): void {
    if (xOrAt instanceof IntPoint) {
      this.set(xOrAt.x, xOrAt.y, yOrPoint as DoublePoint);
    } else if (yOrPoint instanceof DoublePoint) {
      this.set(xOrAt, yOrPoint.x as any, yOrPoint.x, yOrPoint.y);
    } else if (pxOrUndefined instanceof DoublePoint) {
      this.set(xOrAt, yOrPoint, pxOrUndefined.x, pxOrUndefined.y);
    } else {
      const i = this.offset(xOrAt, yOrPoint);
      this.vectors[i] = pxOrUndefined!;
      this.vectors[i + 1] = py!;
    }
  }
  
  add(x: number, y: number, px: number, py: number): void;
  add(x: number, y: number, point: DoublePoint): void;
  add(at: IntPoint, point: DoublePoint): void;
  add(xOrAt: number | IntPoint, yOrPoint: number | DoublePoint, pxOrUndefined?: number | DoublePoint, py?: number): void {
    if (xOrAt instanceof IntPoint) {
      this.add(xOrAt.x, xOrAt.y, yOrPoint as DoublePoint);
    } else if (yOrPoint instanceof DoublePoint) {
      this.add(xOrAt, yOrPoint.x as any, yOrPoint.x, yOrPoint.y);
    } else if (pxOrUndefined instanceof DoublePoint) {
      this.add(xOrAt, yOrPoint, pxOrUndefined.x, pxOrUndefined.y);
    } else {
      const i = this.offset(xOrAt, yOrPoint);
      this.vectors[i] += pxOrUndefined!;
      this.vectors[i + 1] += py!;
    }
  }
  
  private offset(x: number, y: number): number {
    return 2 * (y * this.width + x);
  }
}

