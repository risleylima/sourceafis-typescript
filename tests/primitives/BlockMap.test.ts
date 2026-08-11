// Part of SourceAFIS for TypeScript: Port de BlockMapTest.java

import { BlockMap } from '../../src/engine/primitives/BlockMap';
import { IntPoint } from '../../src/engine/primitives/IntPoint';
import { IntRect } from '../../src/engine/primitives/IntRect';

describe('BlockMap', () => {
  describe('constructor', () => {
    it('should create block map with correct grids', () => {
      const m = new BlockMap(400, 600, 20);
      expect(m.pixels.equals(new IntPoint(400, 600))).toBe(true);
      expect(m.primary.blocks.equals(new IntPoint(20, 30))).toBe(true);
      expect(m.primary.corners.equals(new IntPoint(21, 31))).toBe(true);
      expect(m.secondary.blocks.equals(new IntPoint(21, 31))).toBe(true);
      expect(m.secondary.corners.equals(new IntPoint(22, 32))).toBe(true);
      expect(m.primary.corner(0, 0).equals(new IntPoint(0, 0))).toBe(true);
      expect(m.primary.corner(20, 30).equals(new IntPoint(400, 600))).toBe(true);
      expect(m.primary.corner(10, 15).equals(new IntPoint(200, 300))).toBe(true);
      expect(m.primary.block(0, 0).equals(new IntRect(0, 0, 20, 20))).toBe(true);
      expect(m.primary.block(19, 29).equals(new IntRect(380, 580, 20, 20))).toBe(true);
      expect(m.primary.block(10, 15).equals(new IntRect(200, 300, 20, 20))).toBe(true);
      expect(m.secondary.block(0, 0).equals(new IntRect(0, 0, 10, 10))).toBe(true);
      expect(m.secondary.block(20, 30).equals(new IntRect(390, 590, 10, 10))).toBe(true);
      expect(m.secondary.block(10, 15).equals(new IntRect(190, 290, 20, 20))).toBe(true);
    });
  });
});
