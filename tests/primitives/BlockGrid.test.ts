// Part of SourceAFIS for TypeScript: Port de BlockGridTest.java

import { BlockGrid } from '../../src/engine/primitives/BlockGrid';
import { IntPoint } from '../../src/engine/primitives/IntPoint';
import { IntRect } from '../../src/engine/primitives/IntRect';

describe('BlockGrid', () => {
  let g: BlockGrid;

  beforeEach(() => {
    g = new BlockGrid(3, 4);
    for (let i = 0; i < g.x.length; ++i) {
      g.x[i] = (i + 1) * 10;
    }
    for (let i = 0; i < g.y.length; ++i) {
      g.y[i] = (i + 1) * 100;
    }
  });

  describe('constructor', () => {
    it('should create grid with correct array sizes', () => {
      expect(g.x.length).toBe(4);
      expect(g.y.length).toBe(5);
    });
  });

  describe('constructorFromPoint', () => {
    it('should create grid from IntPoint', () => {
      const grid = new BlockGrid(new IntPoint(2, 3));
      expect(grid.x.length).toBe(3);
      expect(grid.y.length).toBe(4);
    });
  });

  describe('cornerXY', () => {
    it('should return corner by coordinates', () => {
      expect(g.corner(1, 2).equals(new IntPoint(20, 300))).toBe(true);
    });
  });

  describe('cornerAt', () => {
    it('should return corner by IntPoint', () => {
      expect(g.corner(new IntPoint(0, 1)).equals(new IntPoint(10, 200))).toBe(true);
    });
  });

  describe('blockXY', () => {
    it('should return block by coordinates', () => {
      expect(g.block(1, 2).equals(new IntRect(20, 300, 10, 100))).toBe(true);
    });
  });

  describe('blockAt', () => {
    it('should return block by IntPoint', () => {
      expect(g.block(new IntPoint(0, 1)).equals(new IntRect(10, 200, 10, 100))).toBe(true);
    });
  });
});
