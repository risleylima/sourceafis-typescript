// Part of SourceAFIS for TypeScript: Port de DoubleAngleTest.java
// Todos os 12 testes portados do Java

import { DoubleAngle } from '../../src/engine/primitives/DoubleAngle';
import { DoublePoint } from '../../src/engine/primitives/DoublePoint';
import { IntPoint } from '../../src/engine/primitives/IntPoint';
import { assertPointEquals } from './DoublePoint.test';

describe('DoubleAngle', () => {
  describe('toVector', () => {
    it('should convert angle to unit vector', () => {
      assertPointEquals(new DoublePoint(1, 0), DoubleAngle.toVector(-DoubleAngle.PI2), 0.01);
      assertPointEquals(new DoublePoint(0, 1), DoubleAngle.toVector(-1.5 * Math.PI), 0.01);
      assertPointEquals(new DoublePoint(-1, 0), DoubleAngle.toVector(-Math.PI), 0.01);
      assertPointEquals(new DoublePoint(0, -1), DoubleAngle.toVector(-0.5 * Math.PI), 0.01);
      assertPointEquals(new DoublePoint(1, 0), DoubleAngle.toVector(0), 0.01);
      assertPointEquals(new DoublePoint(Math.sqrt(2) / 2, Math.sqrt(2) / 2), DoubleAngle.toVector(Math.PI / 4), 0.01);
      assertPointEquals(new DoublePoint(0, 1), DoubleAngle.toVector(Math.PI / 2), 0.01);
      assertPointEquals(new DoublePoint(-1, 0), DoubleAngle.toVector(Math.PI), 0.01);
      assertPointEquals(new DoublePoint(0, -1), DoubleAngle.toVector(1.5 * Math.PI), 0.01);
      assertPointEquals(new DoublePoint(1, 0), DoubleAngle.toVector(DoubleAngle.PI2), 0.01);
      assertPointEquals(new DoublePoint(0, 1), DoubleAngle.toVector(2.5 * Math.PI), 0.01);
      assertPointEquals(new DoublePoint(-1, 0), DoubleAngle.toVector(3 * Math.PI), 0.01);
      assertPointEquals(new DoublePoint(0, -1), DoubleAngle.toVector(3.5 * Math.PI), 0.01);
      assertPointEquals(new DoublePoint(1, 0), DoubleAngle.toVector(2 * DoubleAngle.PI2), 0.01);
    });
  });

  describe('atan', () => {
    it('should calculate angle from vector', () => {
      expect(DoubleAngle.atan(new DoublePoint(5, 0))).toBeCloseTo(0, 3);
      expect(DoubleAngle.atan(new DoublePoint(1, 1))).toBeCloseTo(0.25 * Math.PI, 3);
      expect(DoubleAngle.atan(new DoublePoint(0, 3))).toBeCloseTo(0.5 * Math.PI, 3);
      expect(DoubleAngle.atan(new DoublePoint(-0.3, 0))).toBeCloseTo(Math.PI, 3);
      expect(DoubleAngle.atan(new DoublePoint(0, -1))).toBeCloseTo(1.5 * Math.PI, 3);
      expect(DoubleAngle.atan(new DoublePoint(1, -1))).toBeCloseTo(1.75 * Math.PI, 3);
    });
  });

  describe('atanPoint', () => {
    it('should calculate angle from IntPoint', () => {
      expect(DoubleAngle.atan(new IntPoint(0, 2))).toBeCloseTo(0.5 * Math.PI, 3);
    });
  });

  describe('atanCenter', () => {
    it('should calculate angle between two points', () => {
      expect(DoubleAngle.atan(new IntPoint(2, 3), new IntPoint(4, 5))).toBeCloseTo(0.25 * Math.PI, 3);
    });
  });

  describe('toOrientation', () => {
    it('should convert angle to orientation', () => {
      expect(DoubleAngle.toOrientation(0)).toBeCloseTo(0, 3);
      expect(DoubleAngle.toOrientation(0.25 * Math.PI)).toBeCloseTo(0.5 * Math.PI, 3);
      expect(DoubleAngle.toOrientation(0.5 * Math.PI)).toBeCloseTo(Math.PI, 3);
      expect(DoubleAngle.toOrientation(Math.PI - 0.000001)).toBeCloseTo(2 * Math.PI, 3);
      expect(DoubleAngle.toOrientation(Math.PI + 0.000001)).toBeCloseTo(0, 3);
      expect(DoubleAngle.toOrientation(1.5 * Math.PI)).toBeCloseTo(Math.PI, 3);
      expect(DoubleAngle.toOrientation(1.75 * Math.PI)).toBeCloseTo(1.5 * Math.PI, 3);
      expect(DoubleAngle.toOrientation(2 * Math.PI - 0.000001)).toBeCloseTo(2 * Math.PI, 3);
    });
  });

  describe('add', () => {
    it('should add angles', () => {
      expect(DoubleAngle.add(0, 0)).toBeCloseTo(0, 3);
      expect(DoubleAngle.add(0.25 * Math.PI, 0.5 * Math.PI)).toBeCloseTo(0.75 * Math.PI, 3);
      expect(DoubleAngle.add(Math.PI, 0.75 * Math.PI)).toBeCloseTo(1.75 * Math.PI, 3);
      expect(DoubleAngle.add(Math.PI, 1.25 * Math.PI)).toBeCloseTo(0.25 * Math.PI, 3);
      expect(DoubleAngle.add(1.75 * Math.PI, 1.75 * Math.PI)).toBeCloseTo(1.5 * Math.PI, 3);
    });
  });

  describe('opposite', () => {
    it('should return opposite angle', () => {
      expect(DoubleAngle.opposite(0)).toBeCloseTo(Math.PI, 3);
      expect(DoubleAngle.opposite(0.25 * Math.PI)).toBeCloseTo(1.25 * Math.PI, 3);
      expect(DoubleAngle.opposite(0.5 * Math.PI)).toBeCloseTo(1.5 * Math.PI, 3);
      expect(DoubleAngle.opposite(Math.PI - 0.000001)).toBeCloseTo(2 * Math.PI, 3);
      expect(DoubleAngle.opposite(Math.PI + 0.000001)).toBeCloseTo(0, 3);
      expect(DoubleAngle.opposite(1.5 * Math.PI)).toBeCloseTo(0.5 * Math.PI, 3);
      expect(DoubleAngle.opposite(2 * Math.PI - 0.000001)).toBeCloseTo(Math.PI, 3);
    });
  });

  describe('distance', () => {
    it('should calculate angular distance', () => {
      expect(DoubleAngle.distance(0, Math.PI)).toBeCloseTo(Math.PI, 3);
      expect(DoubleAngle.distance(1.5 * Math.PI, 0.5 * Math.PI)).toBeCloseTo(Math.PI, 3);
      expect(DoubleAngle.distance(0.75 * Math.PI, 1.5 * Math.PI)).toBeCloseTo(0.75 * Math.PI, 3);
      expect(DoubleAngle.distance(0.25 * Math.PI, 1.75 * Math.PI)).toBeCloseTo(0.5 * Math.PI, 3);
    });
  });

  describe('difference', () => {
    it('should calculate angular difference', () => {
      expect(DoubleAngle.difference(0, Math.PI)).toBeCloseTo(Math.PI, 3);
      expect(DoubleAngle.difference(1.5 * Math.PI, 0.5 * Math.PI)).toBeCloseTo(Math.PI, 3);
      expect(DoubleAngle.difference(0.75 * Math.PI, 1.5 * Math.PI)).toBeCloseTo(1.25 * Math.PI, 3);
      expect(DoubleAngle.difference(0.25 * Math.PI, 1.75 * Math.PI)).toBeCloseTo(0.5 * Math.PI, 3);
    });
  });

  describe('complementary', () => {
    it('should return complementary angle', () => {
      expect(DoubleAngle.complementary(0)).toBeCloseTo(0, 3);
      expect(DoubleAngle.complementary(0.5 * Math.PI)).toBeCloseTo(1.5 * Math.PI, 3);
      expect(DoubleAngle.complementary(Math.PI - 0.0000001)).toBeCloseTo(Math.PI, 3);
      expect(DoubleAngle.complementary(Math.PI + 0.0000001)).toBeCloseTo(Math.PI, 3);
      expect(DoubleAngle.complementary(1.5 * Math.PI)).toBeCloseTo(0.5 * Math.PI, 3);
      expect(DoubleAngle.complementary(2 * Math.PI - 0.0000001)).toBeCloseTo(0, 3);
    });
  });

  describe('bucketCenter', () => {
    it('should calculate bucket center angle', () => {
      expect(DoubleAngle.bucketCenter(0, 4)).toBeCloseTo(0.25 * Math.PI, 3);
      expect(DoubleAngle.bucketCenter(1, 4)).toBeCloseTo(0.75 * Math.PI, 3);
      expect(DoubleAngle.bucketCenter(2, 4)).toBeCloseTo(1.25 * Math.PI, 3);
      expect(DoubleAngle.bucketCenter(3, 4)).toBeCloseTo(1.75 * Math.PI, 3);
    });
  });

  describe('quantize', () => {
    it('should quantize angle to bucket', () => {
      expect(DoubleAngle.quantize(-0.0001, 4)).toBe(0);
      expect(DoubleAngle.quantize(0, 4)).toBe(0);
      expect(DoubleAngle.quantize(0.25 * Math.PI, 4)).toBe(0);
      expect(DoubleAngle.quantize(Math.PI, 5)).toBe(2);
      expect(DoubleAngle.quantize(1.75 * Math.PI, 7)).toBe(6);
      expect(DoubleAngle.quantize(DoubleAngle.PI2 - 0.001, 10)).toBe(9);
      expect(DoubleAngle.quantize(DoubleAngle.PI2 + 0.001, 10)).toBe(9);
    });
  });
});



