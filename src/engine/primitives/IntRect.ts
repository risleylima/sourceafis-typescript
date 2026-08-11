// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from './IntPoint';

export class IntRect {
  public readonly x: number;
  public readonly y: number;
  public readonly width: number;
  public readonly height: number;

  constructor(x: number, y: number, width: number, height: number);
  constructor(size: IntPoint);
  constructor(arg1: number | IntPoint, y?: number, width?: number, height?: number) {
    if (arg1 instanceof IntPoint) {
      this.x = 0;
      this.y = 0;
      this.width = arg1.x;
      this.height = arg1.y;
    } else {
      this.x = arg1;
      this.y = y!;
      this.width = width!;
      this.height = height!;
    }
  }
  
  static fromSize(size: IntPoint): IntRect {
    return new IntRect(0, 0, size.x, size.y);
  }
  
  static between(startX: number, startY: number, endX: number, endY: number): IntRect;
  static between(start: IntPoint, end: IntPoint): IntRect;
  static between(...args: any[]): IntRect {
    if (args.length === 4) {
      const [startX, startY, endX, endY] = args;
      return new IntRect(startX, startY, endX - startX, endY - startY);
    } else {
      const [start, end] = args as [IntPoint, IntPoint];
      return IntRect.between(start.x, start.y, end.x, end.y);
    }
  }
  
  static around(x: number, y: number, radius: number): IntRect;
  static around(center: IntPoint, radius: number): IntRect;
  static around(...args: any[]): IntRect {
    if (args.length === 3) {
      const [x, y, radius] = args;
      return IntRect.between(x - radius, y - radius, x + radius + 1, y + radius + 1);
    } else {
      const [center, radius] = args as [IntPoint, number];
      return IntRect.around(center.x, center.y, radius);
    }
  }
  
  left(): number {
    return this.x;
  }
  
  top(): number {
    return this.y;
  }
  
  right(): number {
    return this.x + this.width;
  }
  
  bottom(): number {
    return this.y + this.height;
  }
  
  area(): number {
    return this.width * this.height;
  }
  
  center(): IntPoint {
    // Java uses integer division (truncates toward zero)
    return new IntPoint(
      Math.trunc((this.right() + this.left()) / 2),
      Math.trunc((this.top() + this.bottom()) / 2)
    );
  }
  
  intersect(other: IntRect): IntRect {
    return IntRect.between(
      new IntPoint(Math.max(this.left(), other.left()), Math.max(this.top(), other.top())),
      new IntPoint(Math.min(this.right(), other.right()), Math.min(this.bottom(), other.bottom()))
    );
  }
  
  move(delta: IntPoint): IntRect {
    return new IntRect(this.x + delta.x, this.y + delta.y, this.width, this.height);
  }
  
  private fields(): [number, number, number, number] {
    return [this.x, this.y, this.width, this.height];
  }

  equals(other: any): boolean {
    return other instanceof IntRect && this.fieldsEquals((other as IntRect).fields());
  }

  private fieldsEquals(otherFields: [number, number, number, number]): boolean {
    const thisFields = this.fields();
    return thisFields[0] === otherFields[0] && 
           thisFields[1] === otherFields[1] && 
           thisFields[2] === otherFields[2] && 
           thisFields[3] === otherFields[3];
  }

  hashCode(): number {
    return this.objectsHash(this.x, this.y, this.width, this.height);
  }

  private objectsHash(...objects: any[]): number {
    let result = 1;
    for (const element of objects) {
      result = 31 * result + (element === null ? 0 : this.objectHashCode(element));
    }
    return result;
  }

  private objectHashCode(obj: any): number {
    if (obj === null) return 0;
    if (typeof obj === 'number') {
      return Math.floor(obj);
    }
    if (typeof obj === 'string') {
      let hash = 0;
      for (let i = 0; i < obj.length; i++) {
        hash = ((hash << 5) - hash + obj.charCodeAt(i)) & 0xffffffff;
      }
      return hash;
    }
    if (typeof obj === 'object' && 'hashCode' in obj) {
      return obj.hashCode();
    }
    return 0;
  }
  
  toString(): string {
    return `[${this.width},${this.height}] @ [${this.x},${this.y}]`;
  }
  
  *[Symbol.iterator](): Generator<IntPoint> {
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        yield new IntPoint(this.x + x, this.y + y);
      }
    }
  }
}

