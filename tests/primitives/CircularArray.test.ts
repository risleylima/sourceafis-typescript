// Part of SourceAFIS for TypeScript: Port de CircularArrayTest.java
// Usa white-box (as any) para métodos/campos privados como no Java (package-private)

import { CircularArray } from '../../src/engine/primitives/CircularArray';

describe('CircularArray', () => {
  let a: CircularArray<number>;

  beforeEach(() => {
    a = new CircularArray<number>(16);
    a.insert(0, 16);
    a.remove(0, 10);
    a.insert(a.size, 4);
    for (let i = 0; i < a.size; ++i) {
      a.set(i, (i + 1) as any);
    }
  });

  describe('constructor', () => {
    it('should create with capacity', () => {
      const arr = new CircularArray<number>(13);
      expect((arr as any).array.length).toBe(13);
      expect(arr.size).toBe(0);
      expect((arr as any).head).toBe(0);
    });
  });

  describe('validateItemIndex', () => {
    it('should validate item index', () => {
      (a as any).validateItemIndex(0);
      (a as any).validateItemIndex(5);
      (a as any).validateItemIndex(9);
      expect(() => (a as any).validateItemIndex(-1)).toThrow('Index out of bounds');
      expect(() => (a as any).validateItemIndex(10)).toThrow('Index out of bounds');
    });
  });

  describe('validateCursorIndex', () => {
    it('should validate cursor index', () => {
      (a as any).validateCursorIndex(0);
      (a as any).validateCursorIndex(4);
      (a as any).validateCursorIndex(10);
      expect(() => (a as any).validateCursorIndex(-1)).toThrow('Index out of bounds');
      expect(() => (a as any).validateCursorIndex(11)).toThrow('Index out of bounds');
    });
  });

  describe('location', () => {
    it('should compute circular location', () => {
      expect((a as any).location(0)).toBe(10);
      expect((a as any).location(4)).toBe(14);
      expect((a as any).location(5)).toBe(15);
      expect((a as any).location(6)).toBe(0);
      expect((a as any).location(8)).toBe(2);
    });
  });

  describe('enlarge', () => {
    it('should enlarge and linearize array', () => {
      (a as any).enlarge();
      expect((a as any).head).toBe(0);
      expect(a.size).toBe(10);
      expect((a as any).array.length).toBe(32);
      for (let i = 0; i < 10; ++i) {
        expect(a.get(i)).toBe(i + 1);
      }
    });
  });

  describe('get', () => {
    it('should get items', () => {
      expect(a.get(0)).toBe(1);
      expect(a.get(5)).toBe(6);
      expect(a.get(9)).toBe(10);
      expect(() => a.get(a.size)).toThrow('Index out of bounds');
    });
  });

  describe('set', () => {
    it('should set items', () => {
      a.set(4, 100 as any);
      a.set(8, 200 as any);
      expect(a.get(4)).toBe(100);
      expect(a.get(8)).toBe(200);
      expect((a as any).array[14]).toBe(100);
      expect((a as any).array[2]).toBe(200);
      expect(() => a.set(a.size, 100 as any)).toThrow('Index out of bounds');
    });
  });

  describe('move_left', () => {
    it('should move elements left', () => {
      (a as any).move(4, 2, 5);
      expect((a as any).array).toEqual([9, 8, 9, 10, null, null, null, null, null, null, 1, 2, 5, 6, 7, 8]);
    });
  });

  describe('move_right', () => {
    it('should move elements right', () => {
      (a as any).move(2, 4, 5);
      expect((a as any).array).toEqual([5, 6, 7, 10, null, null, null, null, null, null, 1, 2, 3, 4, 3, 4]);
    });
  });

  describe('insert_end', () => {
    it('should insert at end', () => {
      a.insert(a.size, 3);
      expect((a as any).head).toBe(10);
      expect(a.size).toBe(13);
      expect((a as any).array).toEqual([7, 8, 9, 10, null, null, null, null, null, null, 1, 2, 3, 4, 5, 6]);
    });
  });

  describe('insert_right', () => {
    it('should insert on right side', () => {
      a.insert(8, 3);
      expect((a as any).head).toBe(10);
      expect(a.size).toBe(13);
      expect((a as any).array).toEqual([7, 8, null, null, null, 9, 10, null, null, null, 1, 2, 3, 4, 5, 6]);
    });
  });

  describe('insert_left', () => {
    it('should insert on left side', () => {
      a.insert(2, 3);
      expect((a as any).head).toBe(7);
      expect(a.size).toBe(13);
      expect((a as any).array).toEqual([7, 8, 9, 10, null, null, null, 1, 2, null, null, null, 3, 4, 5, 6]);
    });
  });

  describe('insert_front', () => {
    it('should insert at front', () => {
      a.insert(0, 3);
      expect((a as any).head).toBe(7);
      expect(a.size).toBe(13);
      expect((a as any).array).toEqual([7, 8, 9, 10, null, null, null, null, null, null, 1, 2, 3, 4, 5, 6]);
    });
  });

  describe('insert_bounds', () => {
    it('should throw for negative index', () => {
      expect(() => a.insert(-1, 1)).toThrow('Index out of bounds');
    });
  });

  describe('insert_negative', () => {
    it('should throw for negative amount', () => {
      expect(() => a.insert(5, -1)).toThrow('Amount cannot be negative');
    });
  });

  describe('insert_enlarge', () => {
    it('should enlarge when inserting many items', () => {
      a.insert(a.size, 200);
      expect((a as any).head).toBe(0);
      expect(a.size).toBe(210);
      expect((a as any).array.length).toBe(256);
    });
  });

  describe('remove_end', () => {
    it('should remove from end', () => {
      a.remove(7, 3);
      expect((a as any).head).toBe(10);
      expect(a.size).toBe(7);
      expect((a as any).array).toEqual([7, null, null, null, null, null, null, null, null, null, 1, 2, 3, 4, 5, 6]);
    });
  });

  describe('remove_right', () => {
    it('should remove on right side', () => {
      a.remove(4, 3);
      expect((a as any).head).toBe(10);
      expect(a.size).toBe(7);
      expect((a as any).array).toEqual([10, null, null, null, null, null, null, null, null, null, 1, 2, 3, 4, 8, 9]);
    });
  });

  describe('remove_left', () => {
    it('should remove on left side', () => {
      a.remove(2, 3);
      expect((a as any).head).toBe(13);
      expect(a.size).toBe(7);
      expect((a as any).array).toEqual([7, 8, 9, 10, null, null, null, null, null, null, null, null, null, 1, 2, 6]);
    });
  });

  describe('remove_front', () => {
    it('should remove from front', () => {
      a.remove(0, 3);
      expect((a as any).head).toBe(13);
      expect(a.size).toBe(7);
      expect((a as any).array).toEqual([7, 8, 9, 10, null, null, null, null, null, null, null, null, null, 4, 5, 6]);
    });
  });

  describe('remove_boundsLeft', () => {
    it('should throw for negative index', () => {
      expect(() => a.remove(-1, 3)).toThrow('Index out of bounds');
    });
  });

  describe('remove_boundsRight', () => {
    it('should throw when range exceeds size', () => {
      expect(() => a.remove(8, 3)).toThrow('Index out of bounds');
    });
  });

  describe('remove_negative', () => {
    it('should throw for negative amount', () => {
      expect(() => a.remove(5, -1)).toThrow('Amount cannot be negative');
    });
  });
});
