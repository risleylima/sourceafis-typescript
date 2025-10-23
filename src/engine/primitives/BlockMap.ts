// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from './IntPoint';
import { BlockGrid } from './BlockGrid';
import { Integers } from './Integers';

export class BlockMap {
  public readonly pixels: IntPoint;
  public readonly primary: BlockGrid;
  public readonly secondary: BlockGrid;
  
  constructor(width: number, height: number, maxBlockSize: number) {
    this.pixels = new IntPoint(width, height);
    this.primary = new BlockGrid(
      new IntPoint(
        Integers.roundUpDiv(this.pixels.x, maxBlockSize),
        Integers.roundUpDiv(this.pixels.y, maxBlockSize)
      )
    );
    
    for (let y = 0; y <= this.primary.blocks.y; y++) {
      this.primary.y[y] = Math.floor(y * this.pixels.y / this.primary.blocks.y);
    }
    for (let x = 0; x <= this.primary.blocks.x; x++) {
      this.primary.x[x] = Math.floor(x * this.pixels.x / this.primary.blocks.x);
    }
    
    this.secondary = new BlockGrid(this.primary.corners);
    this.secondary.y[0] = 0;
    for (let y = 0; y < this.primary.blocks.y; y++) {
      this.secondary.y[y + 1] = this.primary.block(0, y).center().y;
    }
    this.secondary.y[this.secondary.blocks.y] = this.pixels.y;
    this.secondary.x[0] = 0;
    for (let x = 0; x < this.primary.blocks.x; x++) {
      this.secondary.x[x + 1] = this.primary.block(x, 0).center().x;
    }
    this.secondary.x[this.secondary.blocks.x] = this.pixels.x;
  }
}

