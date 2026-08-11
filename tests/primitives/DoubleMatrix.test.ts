// Part of SourceAFIS for TypeScript: Port de DoubleMatrixTest.java

import { DoubleMatrix } from '../../src/engine/primitives/DoubleMatrix';
import { IntPoint } from '../../src/engine/primitives/IntPoint';

describe('DoubleMatrix', () => {
  let m: DoubleMatrix;

  beforeEach(() => {
    m = new DoubleMatrix(3, 4);
    for (let x = 0; x < m.width; ++x) {
      for (let y = 0; y < m.height; ++y) {
        m.set(x, y, 10 * x + y);
      }
    }
  });

  describe('constructor', () => {
    it('should create matrix with correct dimensions', () => {
      expect(m.width).toBe(3);
      expect(m.height).toBe(4);
    });
  });

  describe('constructorFromPoint', () => {
    it('should create matrix from IntPoint', () => {
      const matrix = new DoubleMatrix(new IntPoint(3, 4));
      expect(matrix.width).toBe(3);
      expect(matrix.height).toBe(4);
    });
  });

  describe('size', () => {
    it('should return size as IntPoint', () => {
      expect(m.size().x).toBe(3);
      expect(m.size().y).toBe(4);
    });
  });

  describe('get', () => {
    it('should get by coordinates', () => {
      expect(m.get(1, 2)).toBeCloseTo(12, 3);
      expect(m.get(2, 1)).toBeCloseTo(21, 3);
    });
  });

  describe('getAt', () => {
    it('should get by IntPoint', () => {
      expect(m.get(new IntPoint(0, 3))).toBeCloseTo(3, 3);
      expect(m.get(new IntPoint(2, 2))).toBeCloseTo(22, 3);
    });
  });

  describe('set', () => {
    it('should set by coordinates', () => {
      m.set(1, 2, 101);
      expect(m.get(1, 2)).toBeCloseTo(101, 3);
    });
  });

  describe('setAt', () => {
    it('should set by IntPoint', () => {
      m.set(new IntPoint(2, 3), 101);
      expect(m.get(2, 3)).toBeCloseTo(101, 3);
    });
  });

  describe('add', () => {
    it('should add by coordinates', () => {
      m.add(2, 1, 100);
      expect(m.get(2, 1)).toBeCloseTo(121, 3);
    });
  });

  describe('addAt', () => {
    it('should add by IntPoint', () => {
      m.add(new IntPoint(2, 3), 100);
      expect(m.get(2, 3)).toBeCloseTo(123, 3);
    });
  });

  describe('multiply', () => {
    it('should multiply by coordinates', () => {
      m.multiply(1, 3, 10);
      expect(m.get(1, 3)).toBeCloseTo(130, 3);
    });
  });

  describe('multiplyAt', () => {
    it('should multiply by IntPoint', () => {
      m.multiply(new IntPoint(1, 2), 10);
      expect(m.get(1, 2)).toBeCloseTo(120, 3);
    });
  });
});
