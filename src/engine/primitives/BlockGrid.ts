// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from './IntPoint';
import { IntRect } from './IntRect';

export class BlockGrid {
  public readonly blocks: IntPoint;
  public readonly corners: IntPoint;
  public readonly x: Int32Array;
  public readonly y: Int32Array;
  
  constructor(size: IntPoint);
  constructor(width: number, height: number);
  constructor(widthOrSize: number | IntPoint, height?: number) {
    if (widthOrSize instanceof IntPoint) {
      this.blocks = widthOrSize;
    } else {
      this.blocks = new IntPoint(widthOrSize, height!);
    }
    this.corners = new IntPoint(this.blocks.x + 1, this.blocks.y + 1);
    this.x = new Int32Array(this.blocks.x + 1);
    this.y = new Int32Array(this.blocks.y + 1);
  }
  
  corner(atX: number, atY: number): IntPoint;
  corner(at: IntPoint): IntPoint;
  corner(atXOrAt: number | IntPoint, atY?: number): IntPoint {
    if (atXOrAt instanceof IntPoint) {
      return this.corner(atXOrAt.x, atXOrAt.y);
    }
    return new IntPoint(this.x[atXOrAt], this.y[atY!]);
  }
  
  block(atX: number, atY: number): IntRect;
  block(at: IntPoint): IntRect;
  block(atXOrAt: number | IntPoint, atY?: number): IntRect {
    if (atXOrAt instanceof IntPoint) {
      return this.block(atXOrAt.x, atXOrAt.y);
    }
    return IntRect.between(this.corner(atXOrAt, atY!), this.corner(atXOrAt + 1, atY! + 1));
  }
}

