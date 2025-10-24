// Part of SourceAFIS for TypeScript: Port de DoublesTest.java

import { Doubles } from '../../src/engine/primitives/Doubles';

describe('Doubles', () => {
  describe('sq', () => {
    it('should calculate square', () => {
      expect(Doubles.sq(2.5)).toBeCloseTo(6.25, 3);
      expect(Doubles.sq(-2.5)).toBeCloseTo(6.25, 3);
    });
  });

  describe('interpolate1D', () => {
    it('should interpolate linearly', () => {
      expect(Doubles.interpolate(3, 7, 0.5)).toBeCloseTo(5, 3);
      expect(Doubles.interpolate(3, 7, 0)).toBeCloseTo(3, 3);
      expect(Doubles.interpolate(3, 7, 1)).toBeCloseTo(7, 3);
      expect(Doubles.interpolate(7, 3, 0.25)).toBeCloseTo(6, 3);
      expect(Doubles.interpolate(7, 3, -1)).toBeCloseTo(11, 3);
      expect(Doubles.interpolate(3, 7, 1.5)).toBeCloseTo(9, 3);
    });
  });

  describe('interpolate2D', () => {
    it('should interpolate bilinearly', () => {
      expect(Doubles.interpolate(3, 7, 2, 4, 0, 0)).toBeCloseTo(2, 3);
      expect(Doubles.interpolate(3, 7, 2, 4, 1, 0)).toBeCloseTo(4, 3);
      expect(Doubles.interpolate(3, 7, 2, 4, 0, 1)).toBeCloseTo(3, 3);
      expect(Doubles.interpolate(3, 7, 2, 4, 1, 1)).toBeCloseTo(7, 3);
      expect(Doubles.interpolate(3, 7, 2, 4, 0, 0.5)).toBeCloseTo(2.5, 3);
      expect(Doubles.interpolate(3, 7, 2, 4, 1, 0.5)).toBeCloseTo(5.5, 3);
      expect(Doubles.interpolate(3, 7, 2, 4, 0.5, 0)).toBeCloseTo(3, 3);
      expect(Doubles.interpolate(3, 7, 2, 4, 0.5, 1)).toBeCloseTo(5, 3);
      expect(Doubles.interpolate(3, 7, 2, 4, 0.5, 0.5)).toBeCloseTo(4, 3);
    });
  });

  describe('interpolateExponential', () => {
    it('should interpolate exponentially', () => {
      expect(Doubles.interpolateExponential(3, 10, 0)).toBeCloseTo(3, 3);
      expect(Doubles.interpolateExponential(3, 10, 1)).toBeCloseTo(10, 3);
      expect(Doubles.interpolateExponential(1, 9, 0.5)).toBeCloseTo(3, 3);
      expect(Doubles.interpolateExponential(1, 9, 1.5)).toBeCloseTo(27, 3);
      expect(Doubles.interpolateExponential(1, 9, -0.5)).toBeCloseTo(1 / 3.0, 3);
    });
  });
});



