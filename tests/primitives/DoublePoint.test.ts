// Part of SourceAFIS for TypeScript: Port de DoublePointTest.java
// Todos os 4 testes portados do Java

import { DoublePoint } from '../../src/engine/primitives/DoublePoint';
import { IntPoint } from '../../src/engine/primitives/IntPoint';

// Helper function para comparar pontos com tolerância
export function assertPointEquals(expected: DoublePoint, actual: DoublePoint, tolerance: number): void {
  expect(Math.abs(expected.x - actual.x)).toBeLessThan(tolerance);
  expect(Math.abs(expected.y - actual.y)).toBeLessThan(tolerance);
}

describe('DoublePoint', () => {
  describe('constructor', () => {
    it('should create point with correct coordinates', () => {
      const p = new DoublePoint(2.5, 3.5);
      expect(p.x).toBeCloseTo(2.5, 3);
      expect(p.y).toBeCloseTo(3.5, 3);
    });
  });

  describe('add operation', () => {
    it('should add two points', () => {
      const result = new DoublePoint(2, 3).add(new DoublePoint(4, 5));
      assertPointEquals(new DoublePoint(6, 8), result, 0.001);
    });
  });

  describe('multiply operation', () => {
    it('should multiply by scalar', () => {
      const result = new DoublePoint(2, 3).multiply(0.5);
      assertPointEquals(new DoublePoint(1, 1.5), result, 0.001);
    });
  });

  describe('round operation', () => {
    it('should round to IntPoint', () => {
      expect(new DoublePoint(2.4, 2.6).round()).toEqual(new IntPoint(2, 3));
      expect(new DoublePoint(-2.4, -2.6).round()).toEqual(new IntPoint(-2, -3));
    });
  });
});



