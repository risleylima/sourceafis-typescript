// Part of SourceAFIS for TypeScript: Port de HistogramCubeTest.java

import { HistogramCube } from '../../src/engine/primitives/HistogramCube';
import { IntPoint } from '../../src/engine/primitives/IntPoint';

describe('HistogramCube', () => {
  let h: HistogramCube;

  beforeEach(() => {
    h = new HistogramCube(4, 5, 6);
    for (let x = 0; x < h.width; ++x) {
      for (let y = 0; y < h.height; ++y) {
        for (let z = 0; z < h.bins; ++z) {
          h.set(x, y, z, 100 * x + 10 * y + z);
        }
      }
    }
  });

  describe('constructor', () => {
    it('should create cube with correct dimensions', () => {
      expect(h.width).toBe(4);
      expect(h.height).toBe(5);
      expect(h.bins).toBe(6);
    });
  });

  describe('constrain', () => {
    it('should constrain bin index', () => {
      expect(h.constrain(3)).toBe(3);
      expect(h.constrain(0)).toBe(0);
      expect(h.constrain(5)).toBe(5);
      expect(h.constrain(-1)).toBe(0);
      expect(h.constrain(6)).toBe(5);
    });
  });

  describe('get', () => {
    it('should get by coordinates', () => {
      expect(h.get(2, 3, 4)).toBe(234);
      expect(h.get(3, 1, 2)).toBe(312);
    });
  });

  describe('getAt', () => {
    it('should get by IntPoint', () => {
      expect(h.get(new IntPoint(1, 2), 5)).toBe(125);
      expect(h.get(new IntPoint(2, 4), 3)).toBe(243);
    });
  });

  describe('sum', () => {
    it('should sum bins by coordinates', () => {
      expect(h.sum(1, 2)).toBe(6 * 120 + 1 + 2 + 3 + 4 + 5);
    });
  });

  describe('sumAt', () => {
    it('should sum bins by IntPoint', () => {
      expect(h.sum(new IntPoint(3, 4))).toBe(6 * 340 + 1 + 2 + 3 + 4 + 5);
    });
  });

  describe('set', () => {
    it('should set by coordinates', () => {
      h.set(2, 4, 3, 1000);
      expect(h.get(2, 4, 3)).toBe(1000);
    });
  });

  describe('setAt', () => {
    it('should set by IntPoint', () => {
      h.set(new IntPoint(3, 1), 5, 1000);
      expect(h.get(3, 1, 5)).toBe(1000);
    });
  });

  describe('add', () => {
    it('should add by coordinates', () => {
      h.add(1, 2, 4, 1000);
      expect(h.get(1, 2, 4)).toBe(1124);
    });
  });

  describe('addAt', () => {
    it('should add by IntPoint', () => {
      h.add(new IntPoint(2, 4), 1, 1000);
      expect(h.get(2, 4, 1)).toBe(1241);
    });
  });

  describe('increment', () => {
    it('should increment by coordinates', () => {
      h.increment(3, 4, 1);
      expect(h.get(3, 4, 1)).toBe(342);
    });
  });

  describe('incrementAt', () => {
    it('should increment by IntPoint', () => {
      h.increment(new IntPoint(2, 3), 5);
      expect(h.get(2, 3, 5)).toBe(236);
    });
  });
});
