// Part of SourceAFIS for TypeScript: Port de IntRectTest.java

import { IntRect } from '../../src/engine/primitives/IntRect';
import { IntPoint } from '../../src/engine/primitives/IntPoint';

describe('IntRect', () => {
  describe('constructor', () => {
    it('should create rect with coordinates', () => {
      const b = new IntRect(2, 3, 10, 20);
      expect(b.x).toBe(2);
      expect(b.y).toBe(3);
      expect(b.width).toBe(10);
      expect(b.height).toBe(20);
    });
  });

  describe('constructorFromPoint', () => {
    it('should create rect from IntPoint size', () => {
      const b = new IntRect(new IntPoint(2, 3));
      expect(b.x).toBe(0);
      expect(b.y).toBe(0);
      expect(b.width).toBe(2);
      expect(b.height).toBe(3);
    });
  });

  describe('left', () => {
    it('should return left edge', () => {
      expect(new IntRect(2, 3, 4, 5).left()).toBe(2);
    });
  });

  describe('right', () => {
    it('should return right edge', () => {
      expect(new IntRect(2, 3, 4, 5).right()).toBe(6);
    });
  });

  describe('bottom', () => {
    // Java test method named bottom() asserts top() — keep parity with Java
    it('should return top (Java method name parity)', () => {
      expect(new IntRect(2, 3, 4, 5).top()).toBe(3);
    });
  });

  describe('top', () => {
    // Java test method named top() asserts bottom() — keep parity with Java
    it('should return bottom (Java method name parity)', () => {
      expect(new IntRect(2, 3, 4, 5).bottom()).toBe(8);
    });
  });

  describe('area', () => {
    it('should calculate area', () => {
      expect(new IntRect(2, 3, 4, 5).area()).toBe(20);
    });
  });

  describe('betweenCoordinates', () => {
    it('should create rect between coordinates', () => {
      expect(IntRect.between(2, 3, 6, 8).equals(new IntRect(2, 3, 4, 5))).toBe(true);
    });
  });

  describe('betweenPoints', () => {
    it('should create rect between points', () => {
      expect(
        IntRect.between(new IntPoint(2, 3), new IntPoint(6, 8)).equals(new IntRect(2, 3, 4, 5))
      ).toBe(true);
    });
  });

  describe('aroundCoordinates', () => {
    it('should create rect around coordinates', () => {
      expect(IntRect.around(4, 5, 2).equals(new IntRect(2, 3, 5, 5))).toBe(true);
    });
  });

  describe('aroundPoint', () => {
    it('should create rect around point', () => {
      expect(IntRect.around(new IntPoint(4, 5), 2).equals(new IntRect(2, 3, 5, 5))).toBe(true);
    });
  });

  describe('center', () => {
    it('should calculate center with integer division', () => {
      expect(new IntRect(2, 3, 4, 4).center().equals(new IntPoint(4, 5))).toBe(true);
      expect(new IntRect(2, 3, 5, 5).center().equals(new IntPoint(4, 5))).toBe(true);
      expect(new IntRect(2, 3, 0, 0).center().equals(new IntPoint(2, 3))).toBe(true);
    });
  });

  describe('move', () => {
    it('should move rect by delta', () => {
      expect(
        new IntRect(2, 3, 4, 5).move(new IntPoint(10, 20)).equals(new IntRect(12, 23, 4, 5))
      ).toBe(true);
    });
  });

  describe('intersect', () => {
    it('should intersect with another rect', () => {
      expect(
        new IntRect(20, 30, 40, 50)
          .intersect(new IntRect(58, 27, 7, 8))
          .equals(new IntRect(58, 30, 2, 5))
      ).toBe(true);
      expect(
        new IntRect(20, 30, 40, 50)
          .intersect(new IntRect(18, 77, 7, 8))
          .equals(new IntRect(20, 77, 5, 3))
      ).toBe(true);
      expect(
        new IntRect(20, 30, 40, 50)
          .intersect(new IntRect(30, 40, 20, 30))
          .equals(new IntRect(30, 40, 20, 30))
      ).toBe(true);
    });
  });

  describe('iterator', () => {
    it('should iterate over points in rect', () => {
      const list: IntPoint[] = [];
      for (const c of new IntRect(4, 5, 2, 3)) {
        list.push(c);
      }
      const expected = [
        new IntPoint(4, 5),
        new IntPoint(5, 5),
        new IntPoint(4, 6),
        new IntPoint(5, 6),
        new IntPoint(4, 7),
        new IntPoint(5, 7),
      ];
      expect(list.length).toBe(expected.length);
      for (let i = 0; i < expected.length; i++) {
        expect(list[i].equals(expected[i])).toBe(true);
      }

      for (const c of new IntRect(2, 3, 0, 3)) {
        fail(c.toString());
      }
      for (const c of new IntRect(2, 3, 3, 0)) {
        fail(c.toString());
      }
      for (const c of new IntRect(2, 3, -1, 3)) {
        fail(c.toString());
      }
      for (const c of new IntRect(2, 3, 3, -1)) {
        fail(c.toString());
      }
    });
  });

  describe('toString_readable', () => {
    it('should have readable string representation', () => {
      expect(new IntRect(2, 3, 10, 20).toString()).toBe('[10,20] @ [2,3]');
    });
  });
});
