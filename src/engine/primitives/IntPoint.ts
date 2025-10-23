// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Integers } from './Integers';

export class IntPoint {
  static readonly ZERO = new IntPoint(0, 0);
  
  static readonly EDGE_NEIGHBORS: ReadonlyArray<IntPoint> = [
    new IntPoint(0, -1),
    new IntPoint(-1, 0),
    new IntPoint(1, 0),
    new IntPoint(0, 1)
  ];
  
  static readonly CORNER_NEIGHBORS: ReadonlyArray<IntPoint> = [
    new IntPoint(-1, -1),
    new IntPoint(0, -1),
    new IntPoint(1, -1),
    new IntPoint(-1, 0),
    new IntPoint(1, 0),
    new IntPoint(-1, 1),
    new IntPoint(0, 1),
    new IntPoint(1, 1)
  ];
  
  constructor(
    public readonly x: number,
    public readonly y: number
  ) {}
  
  area(): number {
    return this.x * this.y;
  }
  
  lengthSq(): number {
    return Integers.sq(this.x) + Integers.sq(this.y);
  }
  
  contains(other: IntPoint): boolean {
    return other.x >= 0 && other.y >= 0 && other.x < this.x && other.y < this.y;
  }
  
  plus(other: IntPoint): IntPoint {
    return new IntPoint(this.x + other.x, this.y + other.y);
  }
  
  minus(other: IntPoint): IntPoint {
    return new IntPoint(this.x - other.x, this.y - other.y);
  }
  
  negate(): IntPoint {
    return new IntPoint(-this.x, -this.y);
  }
  
  toDouble(): import('./DoublePoint').DoublePoint {
    const { DoublePoint } = require('./DoublePoint');
    return new DoublePoint(this.x, this.y);
  }
  
  lineTo(to: IntPoint): IntPoint[] {
    const relative = to.minus(this);
    let result: IntPoint[];
    
    if (Math.abs(relative.x) >= Math.abs(relative.y)) {
      result = new Array(Math.abs(relative.x) + 1);
      if (relative.x > 0) {
        for (let i = 0; i <= relative.x; i++) {
          result[i] = new IntPoint(
            this.x + i,
            this.y + Math.round(i * (relative.y / relative.x))
          );
        }
      } else if (relative.x < 0) {
        for (let i = 0; i <= -relative.x; i++) {
          result[i] = new IntPoint(
            this.x - i,
            this.y - Math.round(i * (relative.y / relative.x))
          );
        }
      } else {
        result[0] = this;
      }
    } else {
      result = new Array(Math.abs(relative.y) + 1);
      if (relative.y > 0) {
        for (let i = 0; i <= relative.y; i++) {
          result[i] = new IntPoint(
            this.x + Math.round(i * (relative.x / relative.y)),
            this.y + i
          );
        }
      } else if (relative.y < 0) {
        for (let i = 0; i <= -relative.y; i++) {
          result[i] = new IntPoint(
            this.x - Math.round(i * (relative.x / relative.y)),
            this.y - i
          );
        }
      } else {
        result[0] = this;
      }
    }
    
    return result;
  }
  
  private fields(): [number, number] {
    return [this.x, this.y];
  }

  equals(other: any): boolean {
    return other instanceof IntPoint && this.fieldsEquals((other as IntPoint).fields());
  }

  private fieldsEquals(otherFields: [number, number]): boolean {
    const thisFields = this.fields();
    // Implementação exata do List.equals() do Java
    return thisFields[0] === otherFields[0] && thisFields[1] === otherFields[1];
  }

  hashCode(): number {
    // Implementação exata do Objects.hash(x, y) do Java
    return this.objectsHash(this.x, this.y);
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
  
  compareTo(other: IntPoint): number {
    const resultY = this.compareNumbers(this.y, other.y);
    if (resultY !== 0) return resultY;
    return this.compareNumbers(this.x, other.x);
  }

  private compareNumbers(a: number, b: number): number {
    return a === b ? 0 : (a > b ? 1 : -1);
  }
  
  toString(): string {
    return `[${this.x},${this.y}]`;
  }
  
  *[Symbol.iterator](): Generator<IntPoint> {
    for (let y = 0; y < this.y; y++) {
      for (let x = 0; x < this.x; x++) {
        yield new IntPoint(x, y);
      }
    }
  }
}

