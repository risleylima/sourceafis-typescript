import { IntPoint } from '../../src/engine/primitives/IntPoint';

describe('IntPoint', () => {
  describe('constructor', () => {
    it('should create point with correct coordinates', () => {
      const point = new IntPoint(10, 20);
      expect(point.x).toBe(10);
      expect(point.y).toBe(20);
    });
  });

  describe('equals', () => {
    it('should return true for equal points', () => {
      const p1 = new IntPoint(5, 10);
      const p2 = new IntPoint(5, 10);
      expect(p1.equals(p2)).toBe(true);
    });

    it('should return false for different points', () => {
      const p1 = new IntPoint(5, 10);
      const p2 = new IntPoint(10, 5);
      expect(p1.equals(p2)).toBe(false);
    });

    it('should return false for non-IntPoint objects', () => {
      const p1 = new IntPoint(5, 10);
      expect(p1.equals(null)).toBe(false);
      expect(p1.equals({ x: 5, y: 10 })).toBe(false);
    });
  });

  describe('hashCode', () => {
    it('should return consistent hash for same point', () => {
      const point = new IntPoint(5, 10);
      const hash1 = point.hashCode();
      const hash2 = point.hashCode();
      expect(hash1).toBe(hash2);
    });

    it('should return same hash for equal points', () => {
      const p1 = new IntPoint(5, 10);
      const p2 = new IntPoint(5, 10);
      expect(p1.hashCode()).toBe(p2.hashCode());
    });
  });

  describe('ZERO', () => {
    it('should be origin point', () => {
      expect(IntPoint.ZERO.x).toBe(0);
      expect(IntPoint.ZERO.y).toBe(0);
    });
  });

  describe('lengthSq', () => {
    it('should calculate squared length correctly', () => {
      const point = new IntPoint(3, 4);
      expect(point.lengthSq()).toBe(25); // 3^2 + 4^2 = 9 + 16 = 25
    });

    it('should return 0 for origin', () => {
      expect(IntPoint.ZERO.lengthSq()).toBe(0);
    });
  });

  describe('plus', () => {
    it('should add two points', () => {
      const p1 = new IntPoint(5, 10);
      const p2 = new IntPoint(3, 7);
      const result = p1.plus(p2);
      expect(result.x).toBe(8);
      expect(result.y).toBe(17);
    });
  });

  describe('minus', () => {
    it('should subtract two points', () => {
      const p1 = new IntPoint(10, 20);
      const p2 = new IntPoint(3, 7);
      const result = p1.minus(p2);
      expect(result.x).toBe(7);
      expect(result.y).toBe(13);
    });
  });

  describe('negate', () => {
    it('should negate point coordinates', () => {
      const point = new IntPoint(5, -10);
      const negated = point.negate();
      expect(negated.x).toBe(-5);
      expect(negated.y).toBe(10);
    });
  });
});

