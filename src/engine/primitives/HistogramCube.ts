// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from './IntPoint';

export class HistogramCube {
  public readonly width: number;
  public readonly height: number;
  public readonly bins: number;
  private readonly counts: number[];
  
  constructor(width: number, height: number, bins: number);
  constructor(size: IntPoint, bins: number);
  constructor(widthOrSize: number | IntPoint, heightOrBins: number, bins?: number) {
    if (widthOrSize instanceof IntPoint) {
      this.width = widthOrSize.x;
      this.height = widthOrSize.y;
      this.bins = heightOrBins;
    } else {
      this.width = widthOrSize;
      this.height = heightOrBins;
      this.bins = bins!;
    }
    this.counts = new Array(this.width * this.height * this.bins).fill(0);
  }
  
  constrain(z: number): number {
    return Math.max(0, Math.min(this.bins - 1, z));
  }
  
  get(x: number, y: number, z: number): number;
  get(at: IntPoint, z: number): number;
  get(xOrAt: number | IntPoint, yOrZ: number, z?: number): number {
    if (xOrAt instanceof IntPoint) {
      return this.get(xOrAt.x, xOrAt.y, yOrZ);
    }
    return this.counts[this.offset(xOrAt, yOrZ, z!)];
  }
  
  sum(x: number, y: number): number;
  sum(at: IntPoint): number;
  sum(xOrAt: number | IntPoint, y?: number): number {
    if (xOrAt instanceof IntPoint) {
      return this.sum(xOrAt.x, xOrAt.y);
    }
    let total = 0;
    for (let i = 0; i < this.bins; i++) {
      total += this.get(xOrAt, y!, i);
    }
    return total;
  }
  
  set(x: number, y: number, z: number, value: number): void;
  set(at: IntPoint, z: number, value: number): void;
  set(xOrAt: number | IntPoint, yOrZ: number, zOrValue: number, value?: number): void {
    if (xOrAt instanceof IntPoint) {
      this.set(xOrAt.x, xOrAt.y, yOrZ, zOrValue);
    } else {
      this.counts[this.offset(xOrAt, yOrZ, zOrValue)] = value!;
    }
  }
  
  add(x: number, y: number, z: number, value: number): void;
  add(at: IntPoint, z: number, value: number): void;
  add(xOrAt: number | IntPoint, yOrZ: number, zOrValue: number, value?: number): void {
    if (xOrAt instanceof IntPoint) {
      this.add(xOrAt.x, xOrAt.y, yOrZ, zOrValue);
    } else {
      this.counts[this.offset(xOrAt, yOrZ, zOrValue)] += value!;
    }
  }
  
  increment(x: number, y: number, z: number): void;
  increment(at: IntPoint, z: number): void;
  increment(xOrAt: number | IntPoint, yOrZ: number, z?: number): void {
    if (xOrAt instanceof IntPoint) {
      this.increment(xOrAt.x, xOrAt.y, yOrZ);
    } else {
      this.add(xOrAt, yOrZ, z!, 1);
    }
  }
  
  private offset(x: number, y: number, z: number): number {
    return (y * this.width + x) * this.bins + z;
  }
}

