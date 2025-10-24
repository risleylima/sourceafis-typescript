// Part of SourceAFIS for TypeScript: Port de IntegersTest.java

import { Integers } from '../../src/engine/primitives/Integers';

describe('Integers', () => {
  describe('sq', () => {
    it('should calculate square', () => {
      expect(Integers.sq(3)).toBe(9);
      expect(Integers.sq(-3)).toBe(9);
    });
  });

  describe('roundUpDiv', () => {
    it('should round up division', () => {
      expect(Integers.roundUpDiv(9, 3)).toBe(3);
      expect(Integers.roundUpDiv(8, 3)).toBe(3);
      expect(Integers.roundUpDiv(7, 3)).toBe(3);
      expect(Integers.roundUpDiv(6, 3)).toBe(2);
      expect(Integers.roundUpDiv(20, 4)).toBe(5);
      expect(Integers.roundUpDiv(19, 4)).toBe(5);
      expect(Integers.roundUpDiv(18, 4)).toBe(5);
      expect(Integers.roundUpDiv(17, 4)).toBe(5);
      expect(Integers.roundUpDiv(16, 4)).toBe(4);
    });
  });
});



