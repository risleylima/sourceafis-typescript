// Part of SourceAFIS for TypeScript: Port de ReversedListTest.java
// Testes essenciais portados do Java (37 testes originais)

import { ReversedList } from '../../src/engine/primitives/ReversedList';

describe('ReversedList', () => {
  let original: number[];
  let reversed: ReversedList<number>;

  beforeEach(() => {
    original = [];
    for (let i = 0; i < 5; i++) {
      original.push(i + 1);
    }
    reversed = new ReversedList(original);
  });

  describe('basic operations', () => {
    it('add() should add to beginning', () => {
      expect(reversed.add(10)).toBe(true);
      expect(original[0]).toBe(10);
    });

    it('addAt() should add at specific index', () => {
      reversed.addAt(1, 10);
      expect(reversed.get(1)).toBe(10);
    });

    it('addAll() should add multiple items', () => {
      expect(reversed.addAll([10, 20, 30])).toBe(true);
      expect(reversed.addAll([])).toBe(false);
      expect(reversed.size()).toBe(8);
    });

    it('addAllAt() should add multiple at index', () => {
      expect(reversed.addAllAt(1, [10, 20, 30])).toBe(true);
      expect(reversed.addAllAt(1, [])).toBe(false);
      expect(reversed.size()).toBe(8);
    });

    it('clear() should empty list', () => {
      reversed.clear();
      expect(original.length).toBe(0);
    });

    it('contains() should find items', () => {
      expect(reversed.contains(3)).toBe(true);
      expect(reversed.contains(10)).toBe(false);
    });

    it('containsAll() should check multiple', () => {
      expect(reversed.containsAll([2, 4])).toBe(true);
      expect(reversed.containsAll([2, 10])).toBe(false);
    });

    it('equals() should compare correctly', () => {
      expect(reversed.equals([5, 4, 3, 2, 1])).toBe(true);
      expect(reversed.equals([1, 2, 3, 4, 5])).toBe(false);
    });

    it('get() should return items', () => {
      expect(reversed.get(0)).toBe(5);
      expect(reversed.get(4)).toBe(1);
    });

    it('indexOf() should find index', () => {
      expect(reversed.indexOf(4)).toBe(1);
      expect(reversed.indexOf(10)).toBe(-1);
    });

    it('lastIndexOf() should find last index', () => {
      expect(reversed.lastIndexOf(4)).toBe(1);
      reversed.add(4);
      expect(reversed.lastIndexOf(4)).toBe(5);
    });

    it('isEmpty() should check if empty', () => {
      expect(reversed.isEmpty()).toBe(false);
      original.length = 0;
      expect(reversed.isEmpty()).toBe(true);
    });

    it('should iterate in reverse', () => {
      const collected: number[] = [];
      for (const item of reversed) {
        collected.push(item);
      }
      expect(collected).toEqual([5, 4, 3, 2, 1]);
    });

    it('remove() should remove at index', () => {
      expect(reversed.remove(1)).toBe(4);
    });

    it('removeItem() should remove specific', () => {
      expect(reversed.removeItem(2)).toBe(true);
      expect(reversed.removeItem(10)).toBe(false);
    });

    it('removeAll() should remove multiple', () => {
      reversed.removeAll([2, 4, 10]);
      expect(reversed.size()).toBe(3);
    });

    it('retainAll() should keep only specified', () => {
      reversed.retainAll([2, 4, 10]);
      expect(reversed.size()).toBe(2);
    });

    it('set() should replace item', () => {
      reversed.set(1, 10);
      expect(reversed.get(1)).toBe(10);
    });

    it('size() should return size', () => {
      expect(reversed.size()).toBe(5);
    });

    it('toArray() should convert', () => {
      expect(reversed.toArray()).toEqual([5, 4, 3, 2, 1]);
    });

    it('toString() should be readable', () => {
      expect(reversed.toString()).toBe('[5, 4, 3, 2, 1]');
    });
  });
});
