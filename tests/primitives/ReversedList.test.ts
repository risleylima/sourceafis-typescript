// Part of SourceAFIS for TypeScript: Port completo de ReversedListTest.java
// Todos os 37 testes portados do Java

import { ReversedList } from '../../src/engine/primitives/ReversedList';

describe('ReversedList', () => {
  let original: number[];
  let reversed: ReversedList<number>;
  let iterator: ReturnType<ReversedList<number>['listIterator']>;

  beforeEach(() => {
    original = [];
    for (let i = 0; i < 5; i++) {
      original.push(i + 1);
    }
    reversed = new ReversedList(original);
    iterator = reversed.listIterator();
  });

  describe('add', () => {
    it('add() should add to beginning of inner', () => {
      expect(reversed.add(10)).toBe(true);
      expect(original).toEqual([10, 1, 2, 3, 4, 5]);
    });
  });

  describe('addAt', () => {
    it('addAt() should add at specific index', () => {
      reversed.addAt(1, 10);
      reversed.addAt(6, 20);
      reversed.addAt(0, 30);
      expect(original).toEqual([20, 1, 2, 3, 4, 10, 5, 30]);
    });
  });

  describe('addAt_bounds', () => {
    it('addAt() should throw for out of bounds', () => {
      expect(() => reversed.addAt(6, 10)).toThrow('Index out of bounds');
    });
  });

  describe('addAll', () => {
    it('addAll() should add multiple items', () => {
      expect(reversed.addAll([10, 20, 30])).toBe(true);
      expect(reversed.addAll([])).toBe(false);
      expect(original).toEqual([30, 20, 10, 1, 2, 3, 4, 5]);
    });
  });

  describe('addAllAt', () => {
    it('addAllAt() should add multiple at index', () => {
      expect(reversed.addAllAt(1, [10, 20, 30])).toBe(true);
      expect(reversed.addAllAt(1, [])).toBe(false);
      expect(original).toEqual([1, 2, 3, 4, 30, 20, 10, 5]);
    });
  });

  describe('addAllAt_bounds', () => {
    it('addAllAt() should throw for out of bounds', () => {
      expect(() => reversed.addAllAt(6, [10])).toThrow('Index out of bounds');
    });
  });

  describe('clear', () => {
    it('clear() should empty list', () => {
      reversed.clear();
      expect(original.length).toBe(0);
    });
  });

  describe('contains', () => {
    it('contains() should find items', () => {
      expect(reversed.contains(3)).toBe(true);
      expect(reversed.contains(10)).toBe(false);
    });
  });

  describe('containsAll', () => {
    it('containsAll() should check multiple', () => {
      expect(reversed.containsAll([2, 4])).toBe(true);
      expect(reversed.containsAll([2, 10])).toBe(false);
    });
  });

  describe('equals', () => {
    it('equals() should compare correctly', () => {
      expect(reversed.equals([5, 4, 3, 2, 1])).toBe(true);
      expect(reversed.equals([1, 2, 3, 4, 5])).toBe(false);
      expect(reversed.equals([5, 4, 3, 2])).toBe(false);
      expect(reversed.equals(3 as any)).toBe(false);
    });
  });

  describe('get', () => {
    it('get() should return items and check bounds', () => {
      expect(reversed.get(1)).toBe(4);
      expect(reversed.get(3)).toBe(2);
      expect(() => reversed.get(-1)).toThrow('Index out of bounds');
      expect(() => reversed.get(5)).toThrow('Index out of bounds');
    });
  });

  describe('hashCodePass', () => {
    it('hashCode() should match inner list hash', () => {
      let innerHash = 1;
      for (const e of original) {
        innerHash = 31 * innerHash + e;
      }
      expect(reversed.hashCode()).toBe(innerHash);
    });
  });

  describe('indexOf', () => {
    it('indexOf() should find index', () => {
      reversed.add(4);
      expect(reversed.indexOf(4)).toBe(1);
      expect(reversed.indexOf(10)).toBe(-1);
    });
  });

  describe('isEmpty', () => {
    it('isEmpty() should check if empty', () => {
      expect(reversed.isEmpty()).toBe(false);
      original.length = 0;
      expect(reversed.isEmpty()).toBe(true);
    });
  });

  describe('iterator', () => {
    it('should iterate in reverse', () => {
      const collected: number[] = [];
      for (const item of reversed) {
        collected.push(item);
      }
      expect(collected).toEqual([5, 4, 3, 2, 1]);
    });
  });

  describe('lastIndexOf', () => {
    it('lastIndexOf() should find last index', () => {
      expect(reversed.lastIndexOf(4)).toBe(1);
      reversed.add(4);
      expect(reversed.lastIndexOf(4)).toBe(5);
      expect(reversed.lastIndexOf(10)).toBe(-1);
    });
  });

  describe('listIterator', () => {
    it('listIterator() should start at 0', () => {
      expect(reversed.listIterator().nextIndex()).toBe(0);
    });
  });

  describe('listIteratorAt', () => {
    it('listIteratorAt() should start at index', () => {
      expect(reversed.listIterator(3).nextIndex()).toBe(3);
      expect(() => reversed.listIterator(6)).toThrow('Index out of bounds');
    });
  });

  describe('removeAt', () => {
    it('remove() should remove at index', () => {
      expect(reversed.remove(1)).toBe(4);
      expect(reversed.toArray()).toEqual([5, 3, 2, 1]);
    });
  });

  describe('removeAt_bounds', () => {
    it('remove() should throw for out of bounds', () => {
      expect(() => reversed.remove(-1)).toThrow('Index out of bounds');
      expect(() => reversed.remove(5)).toThrow('Index out of bounds');
    });
  });

  describe('removeItem', () => {
    it('removeItem() should remove specific', () => {
      reversed.add(4);
      expect(reversed.removeItem(4)).toBe(true);
      expect(reversed.removeItem(10)).toBe(false);
      expect(reversed.toArray()).toEqual([5, 3, 2, 1, 4]);
    });
  });

  describe('removeAll', () => {
    it('removeAll() should remove multiple', () => {
      reversed.removeAll([2, 4, 10]);
      expect(reversed.toArray()).toEqual([5, 3, 1]);
    });
  });

  describe('retainAll', () => {
    it('retainAll() should keep only specified', () => {
      reversed.retainAll([2, 4, 10]);
      expect(reversed.toArray()).toEqual([4, 2]);
    });
  });

  describe('set', () => {
    it('set() should replace item and check bounds', () => {
      reversed.set(1, 10);
      expect(reversed.toArray()).toEqual([5, 10, 3, 2, 1]);
      expect(() => reversed.set(-1, 10)).toThrow('Index out of bounds');
      expect(() => reversed.set(5, 10)).toThrow('Index out of bounds');
    });
  });

  describe('size', () => {
    it('size() should return size', () => {
      expect(reversed.size()).toBe(5);
    });
  });

  describe('subList', () => {
    it('subList() should return live view', () => {
      const s = reversed.subList(1, 4);
      expect(s.toArray()).toEqual([4, 3, 2]);
      s.remove(0);
      expect(reversed.toArray()).toEqual([5, 3, 2, 1]);
      s.add(10);
      expect(reversed.toArray()).toEqual([5, 3, 2, 10, 1]);
    });
  });

  describe('toArray', () => {
    it('toArray() should convert', () => {
      expect(reversed.toArray()).toEqual([5, 4, 3, 2, 1]);
      expect(() => reversed.toArray(new Array(10))).toThrow('UnsupportedOperationException');
    });
  });

  describe('toString_readable', () => {
    it('toString() should be readable', () => {
      expect(reversed.toString()).toBe('[5, 4, 3, 2, 1]');
    });
  });

  describe('listIterator_add', () => {
    it('listIterator.add() should throw unsupported', () => {
      expect(() => iterator.add(10)).toThrow('UnsupportedOperationException');
    });
  });

  describe('listIterator_hasNext', () => {
    it('listIterator.hasNext() should check for next', () => {
      for (let i = 0; i < 5; i++) {
        expect(iterator.hasNext()).toBe(true);
        iterator.next();
      }
      expect(iterator.hasNext()).toBe(false);
    });
  });

  describe('listIterator_next', () => {
    it('listIterator.next() should return items', () => {
      for (let i = 0; i < 5; i++) {
        expect(iterator.next()).toBe(5 - i);
      }
      expect(() => iterator.next()).toThrow('NoSuchElementException');
    });
  });

  describe('listIterator_nextIndex', () => {
    it('listIterator.nextIndex() should return index', () => {
      for (let i = 0; i < 5; i++) {
        expect(iterator.nextIndex()).toBe(i);
        iterator.next();
      }
      expect(iterator.nextIndex()).toBe(5);
    });
  });

  describe('listIterator_hasPrevious', () => {
    it('listIterator.hasPrevious() should check for previous', () => {
      expect(iterator.hasPrevious()).toBe(false);
      for (let i = 0; i < 5; i++) {
        iterator.next();
        expect(iterator.hasPrevious()).toBe(true);
      }
    });
  });

  describe('listIterator_previous', () => {
    it('listIterator.previous() should return items', () => {
      for (let i = 0; i < 5; i++) {
        iterator.next();
      }
      for (let i = 0; i < 5; i++) {
        expect(iterator.previous()).toBe(i + 1);
      }
      expect(() => iterator.previous()).toThrow('NoSuchElementException');
    });
  });

  describe('listIterator_previousIndex', () => {
    it('listIterator.previousIndex() should return index', () => {
      expect(iterator.previousIndex()).toBe(-1);
      for (let i = 0; i < 5; i++) {
        iterator.next();
        expect(iterator.previousIndex()).toBe(i);
      }
    });
  });

  describe('listIterator_remove', () => {
    it('listIterator.remove() should throw unsupported', () => {
      expect(() => iterator.remove()).toThrow('UnsupportedOperationException');
    });
  });

  describe('listIterator_set', () => {
    it('listIterator.set() should throw unsupported', () => {
      expect(() => iterator.set(10)).toThrow('UnsupportedOperationException');
    });
  });
});
