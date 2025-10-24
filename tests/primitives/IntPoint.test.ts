// Part of SourceAFIS for TypeScript: Port completo de IntPointTest.java
// Todos os 15 testes portados do Java

import { IntPoint } from '../../src/engine/primitives/IntPoint';
import { assertPointEquals } from './DoublePoint.test';
import { DoublePoint } from '../../src/engine/primitives/DoublePoint';

describe('IntPoint', () => {
  describe('constructor', () => {
    it('should create point with correct coordinates', () => {
      const p = new IntPoint(2, 3);
      expect(p.x).toBe(2);
      expect(p.y).toBe(3);
    });
  });

  describe('area', () => {
    it('should calculate area', () => {
      expect(new IntPoint(2, 3).area()).toBe(6);
    });
  });

  describe('lengthSq', () => {
    it('should calculate squared length correctly', () => {
      expect(new IntPoint(3, 4).lengthSq()).toBe(25);
      expect(new IntPoint(-3, -4).lengthSq()).toBe(25);
    });

    it('should return 0 for origin', () => {
      expect(IntPoint.ZERO.lengthSq()).toBe(0);
    });
  });

  describe('contains', () => {
    it('should check if point is within bounds', () => {
      const p = new IntPoint(3, 4);
      expect(p.contains(new IntPoint(1, 1))).toBe(true);
      expect(p.contains(new IntPoint(0, 0))).toBe(true);
      expect(p.contains(new IntPoint(2, 3))).toBe(true);
      expect(p.contains(new IntPoint(0, 3))).toBe(true);
      expect(p.contains(new IntPoint(2, 0))).toBe(true);
      expect(p.contains(new IntPoint(-1, 1))).toBe(false);
      expect(p.contains(new IntPoint(1, -1))).toBe(false);
      expect(p.contains(new IntPoint(-2, -3))).toBe(false);
      expect(p.contains(new IntPoint(1, 4))).toBe(false);
      expect(p.contains(new IntPoint(3, 1))).toBe(false);
      expect(p.contains(new IntPoint(1, 7))).toBe(false);
      expect(p.contains(new IntPoint(5, 1))).toBe(false);
      expect(p.contains(new IntPoint(8, 9))).toBe(false);
    });
  });

  describe('plus', () => {
    it('should add two points', () => {
      expect(new IntPoint(2, 3).plus(new IntPoint(4, 5))).toEqual(new IntPoint(6, 8));
    });
  });

  describe('minus', () => {
    it('should subtract two points', () => {
      expect(new IntPoint(6, 8).minus(new IntPoint(4, 5))).toEqual(new IntPoint(2, 3));
    });
  });

  describe('negate', () => {
    it('should negate point coordinates', () => {
      expect(new IntPoint(2, 3).negate()).toEqual(new IntPoint(-2, -3));
    });
  });

  describe('toDouble', () => {
    it('should convert to DoublePoint', () => {
      assertPointEquals(new DoublePoint(2, 3), new IntPoint(2, 3).toDouble(), 0.001);
    });
  });

  describe('equals', () => {
    it('should return true for equal points', () => {
      expect(new IntPoint(2, 3).equals(new IntPoint(2, 3))).toBe(true);
      expect(new IntPoint(2, 3).equals(new IntPoint(0, 3))).toBe(false);
      expect(new IntPoint(2, 3).equals(new IntPoint(2, 0))).toBe(false);
      expect(new IntPoint(2, 3).equals(null)).toBe(false);
      expect(new IntPoint(2, 3).equals(1 as any)).toBe(false);
    });
  });

  describe('hashCode', () => {
    it('should return consistent hash for same point', () => {
      expect(new IntPoint(2, 3).hashCode()).toBe(new IntPoint(2, 3).hashCode());
      expect(new IntPoint(2, 3).hashCode()).not.toBe(new IntPoint(-2, 3).hashCode());
      expect(new IntPoint(2, 3).hashCode()).not.toBe(new IntPoint(2, -3).hashCode());
    });
  });

  describe('ZERO', () => {
    it('should be origin point', () => {
      expect(IntPoint.ZERO.x).toBe(0);
      expect(IntPoint.ZERO.y).toBe(0);
    });
  });

  describe('edgeNeighbors', () => {
    it('should have 4 edge neighbors', () => {
      const set = new Set<string>();
      for (const n of IntPoint.EDGE_NEIGHBORS) {
        set.add(`${n.x},${n.y}`);
        expect(n.lengthSq()).toBe(1);
      }
      expect(set.size).toBe(4);
    });
  });

  describe('cornerNeighbors', () => {
    it('should have 8 corner neighbors', () => {
      const set = new Set<string>();
      for (const n of IntPoint.CORNER_NEIGHBORS) {
        set.add(`${n.x},${n.y}`);
        expect(n.lengthSq() === 1 || n.lengthSq() === 2).toBe(true);
      }
      expect(set.size).toBe(8);
    });
  });

  describe('iterator', () => {
    it('should iterate over rectangle', () => {
      const list: IntPoint[] = [];
      for (const p of new IntPoint(2, 3)) {
        list.push(p);
      }
      expect(list).toEqual([
        new IntPoint(0, 0),
        new IntPoint(1, 0),
        new IntPoint(0, 1),
        new IntPoint(1, 1),
        new IntPoint(0, 2),
        new IntPoint(1, 2)
      ]);
    });

    it('should not iterate for invalid sizes', () => {
      let count = 0;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      for (const _ of new IntPoint(0, 3)) {
        count++;
      }
      expect(count).toBe(0);

      count = 0;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      for (const _ of new IntPoint(3, 0)) {
        count++;
      }
      expect(count).toBe(0);

      count = 0;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      for (const _ of new IntPoint(-1, 3)) {
        count++;
      }
      expect(count).toBe(0);

      count = 0;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      for (const _ of new IntPoint(3, -1)) {
        count++;
      }
      expect(count).toBe(0);
    });
  });

  describe('lineTo', () => {
    function checkLineTo(x1: number, y1: number, x2: number, y2: number, ...points: number[]): void {
      const expected: IntPoint[] = [];
      for (let i = 0; i < points.length; i += 2) {
        expected.push(new IntPoint(points[i], points[i + 1]));
      }
      const result = new IntPoint(x1, y1).lineTo(new IntPoint(x2, y2));
      expect(result).toEqual(expected);
    }

    it('should draw line between points', () => {
      checkLineTo(2, 3, 2, 3, 2, 3);
      checkLineTo(2, 3, 1, 4, 2, 3, 1, 4);
      checkLineTo(2, 3, -1, 3, 2, 3, 1, 3, 0, 3, -1, 3);
      checkLineTo(-1, 2, 0, -1, -1, 2, -1, 1, 0, 0, 0, -1);
      checkLineTo(1, 1, 3, 7, 1, 1, 1, 2, 2, 3, 2, 4, 2, 5, 3, 6, 3, 7);
      checkLineTo(1, 3, 6, 1, 1, 3, 2, 3, 3, 2, 4, 2, 5, 1, 6, 1);
    });
  });

  describe('toString', () => {
    it('should have readable string representation', () => {
      expect(new IntPoint(2, 3).toString()).toBe('[2,3]');
    });
  });
});
