// Part of SourceAFIS for TypeScript: Port de DoublePointMatrixTest.java

import { DoublePointMatrix } from '../../src/engine/primitives/DoublePointMatrix';
import { DoublePoint } from '../../src/engine/primitives/DoublePoint';
import { IntPoint } from '../../src/engine/primitives/IntPoint';
import { assertPointEquals } from './DoublePoint.test';

describe('DoublePointMatrix', () => {
  let m: DoublePointMatrix;

  beforeEach(() => {
    m = new DoublePointMatrix(4, 5);
    for (let x = 0; x < m.width; ++x) {
      for (let y = 0; y < m.height; ++y) {
        m.set(x, y, new DoublePoint(10 * x, 10 * y));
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
      const matrix = new DoublePointMatrix(new IntPoint(4, 5));
      expect(matrix.width).toBe(4);
      expect(matrix.height).toBe(5);
    });
  });

  describe('get', () => {
    it('should get by coordinates', () => {
      assertPointEquals(new DoublePoint(20, 30), m.get(2, 3), 0.001);
      assertPointEquals(new DoublePoint(30, 10), m.get(3, 1), 0.001);
    });
  });

  describe('getAt', () => {
    it('should get by IntPoint', () => {
      assertPointEquals(new DoublePoint(10, 20), m.get(new IntPoint(1, 2)), 0.001);
      assertPointEquals(new DoublePoint(20, 40), m.get(new IntPoint(2, 4)), 0.001);
    });
  });

  describe('setValues', () => {
    it('should set by coordinate values', () => {
      m.set(2, 4, 101, 102);
      assertPointEquals(new DoublePoint(101, 102), m.get(2, 4), 0.001);
    });
  });

  describe('set', () => {
    it('should set by DoublePoint', () => {
      m.set(1, 2, new DoublePoint(101, 102));
      assertPointEquals(new DoublePoint(101, 102), m.get(1, 2), 0.001);
    });
  });

  describe('setAt', () => {
    it('should set by IntPoint and DoublePoint', () => {
      m.set(new IntPoint(3, 2), new DoublePoint(101, 102));
      assertPointEquals(new DoublePoint(101, 102), m.get(3, 2), 0.001);
    });
  });

  describe('addValues', () => {
    it('should add by coordinate values', () => {
      m.add(3, 1, 100, 200);
      assertPointEquals(new DoublePoint(130, 210), m.get(3, 1), 0.001);
    });
  });

  describe('add', () => {
    it('should add by DoublePoint', () => {
      m.add(2, 3, new DoublePoint(100, 200));
      assertPointEquals(new DoublePoint(120, 230), m.get(2, 3), 0.001);
    });
  });

  describe('addAt', () => {
    it('should add by IntPoint and DoublePoint', () => {
      m.add(new IntPoint(2, 4), new DoublePoint(100, 200));
      assertPointEquals(new DoublePoint(120, 240), m.get(2, 4), 0.001);
    });
  });
});
