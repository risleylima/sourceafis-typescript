// Part of SourceAFIS for TypeScript: Port de BooleanMatrixTest.java

import { BooleanMatrix } from '../../src/engine/primitives/BooleanMatrix';
import { IntPoint } from '../../src/engine/primitives/IntPoint';

describe('BooleanMatrix', () => {
  let m: BooleanMatrix;

  beforeEach(() => {
    m = new BooleanMatrix(4, 5);
    for (let x = 0; x < m.width; ++x) {
      for (let y = 0; y < m.height; ++y) {
        m.set(x, y, (x + y) % 2 > 0);
      }
    }
  });

  describe('constructor', () => {
    it('should create matrix with correct dimensions', () => {
      expect(m.width).toBe(4);
      expect(m.height).toBe(5);
    });
  });

  describe('constructorFromPoint', () => {
    it('should create matrix from IntPoint', () => {
      const matrix = new BooleanMatrix(new IntPoint(4, 5));
      expect(matrix.width).toBe(4);
      expect(matrix.height).toBe(5);
    });
  });

  describe('constructorCloning', () => {
    it('should clone matrix', () => {
      const clone = new BooleanMatrix(m);
      expect(clone.width).toBe(4);
      expect(clone.height).toBe(5);
      for (let x = 0; x < clone.width; ++x) {
        for (let y = 0; y < clone.height; ++y) {
          expect(clone.get(x, y)).toBe(m.get(x, y));
        }
      }
    });
  });

  describe('size', () => {
    it('should return size as IntPoint', () => {
      expect(m.size().x).toBe(4);
      expect(m.size().y).toBe(5);
    });
  });

  describe('get', () => {
    it('should get by coordinates', () => {
      expect(m.get(1, 4)).toBe(true);
      expect(m.get(3, 1)).toBe(false);
    });
  });

  describe('getAt', () => {
    it('should get by IntPoint', () => {
      expect(m.get(new IntPoint(3, 2))).toBe(true);
      expect(m.get(new IntPoint(2, 4))).toBe(false);
    });
  });

  describe('getFallback', () => {
    it('should use fallback for out of bounds', () => {
      expect(m.get(0, 0, true)).toBe(false);
      expect(m.get(3, 0, false)).toBe(true);
      expect(m.get(0, 4, true)).toBe(false);
      expect(m.get(3, 4, false)).toBe(true);
      expect(m.get(-1, 4, false)).toBe(false);
      expect(m.get(-1, 4, true)).toBe(true);
      expect(m.get(2, -1, false)).toBe(false);
      expect(m.get(4, 2, true)).toBe(true);
      expect(m.get(2, 5, false)).toBe(false);
    });
  });

  describe('getAtFallback', () => {
    it('should use fallback for out of bounds with IntPoint', () => {
      expect(m.get(new IntPoint(0, 0), true)).toBe(false);
      expect(m.get(new IntPoint(3, 0), false)).toBe(true);
      expect(m.get(new IntPoint(0, 4), true)).toBe(false);
      expect(m.get(new IntPoint(3, 4), false)).toBe(true);
      expect(m.get(new IntPoint(-1, 2), false)).toBe(false);
      expect(m.get(new IntPoint(-1, 2), true)).toBe(true);
      expect(m.get(new IntPoint(0, -1), false)).toBe(false);
      expect(m.get(new IntPoint(4, 0), true)).toBe(true);
      expect(m.get(new IntPoint(0, 5), false)).toBe(false);
    });
  });

  describe('set', () => {
    it('should set by coordinates', () => {
      expect(m.get(2, 4)).toBe(false);
      m.set(2, 4, true);
      expect(m.get(2, 4)).toBe(true);
    });
  });

  describe('setAt', () => {
    it('should set by IntPoint', () => {
      expect(m.get(1, 2)).toBe(true);
      m.set(new IntPoint(1, 2), false);
      expect(m.get(1, 2)).toBe(false);
    });
  });

  describe('invert', () => {
    it('should invert all cells', () => {
      m.invert();
      expect(m.get(0, 0)).toBe(true);
      expect(m.get(3, 0)).toBe(false);
      expect(m.get(0, 4)).toBe(true);
      expect(m.get(3, 4)).toBe(false);
      expect(m.get(1, 3)).toBe(true);
      expect(m.get(2, 1)).toBe(false);
    });
  });

  describe('merge', () => {
    it('should merge with another matrix', () => {
      expect(m.get(3, 2)).toBe(true);
      const o = new BooleanMatrix(4, 5);
      for (let x = 0; x < m.width; ++x) {
        for (let y = 0; y < m.height; ++y) {
          o.set(x, y, x < 2 && y < 3);
        }
      }
      m.merge(o);
      expect(m.get(0, 0)).toBe(true);
      expect(m.get(1, 2)).toBe(true);
      expect(m.get(1, 3)).toBe(false);
      expect(m.get(3, 2)).toBe(true);
      for (let x = 0; x < m.width; ++x) {
        for (let y = 0; y < m.height; ++y) {
          expect(m.get(x, y)).toBe((x + y) % 2 > 0 || (x < 2 && y < 3));
        }
      }
    });
  });
});
