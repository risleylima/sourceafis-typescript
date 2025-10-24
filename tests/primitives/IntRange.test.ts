// Part of SourceAFIS for TypeScript: Port de IntRangeTest.java

import { IntRange } from '../../src/engine/primitives/IntRange';

describe('IntRange', () => {
  describe('constructor', () => {
    it('should create range with start and end', () => {
      const r = new IntRange(3, 10);
      expect(r.start).toBe(3);
      expect(r.end).toBe(10);
    });
  });

  describe('length', () => {
    it('should calculate range length', () => {
      expect(new IntRange(3, 10).length()).toBe(7);
    });
  });
});



