// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Live sub-list view of an array (equivalent to Java ArrayList.subList).
 * Used by ReversedList.subList to preserve shared mutation semantics.
 */
export class ArraySubList<T> {
  constructor(
    private parent: T[],
    private from: number,
    private to: number
  ) {}

  get length(): number {
    return this.to - this.from;
  }

  set length(n: number) {
    if (n === 0) {
      this.parent.splice(this.from, this.to - this.from);
      this.to = this.from;
    } else if (n < this.length) {
      const removeCount = this.length - n;
      this.parent.splice(this.from + n, removeCount);
      this.to -= removeCount;
    }
  }

  get(index: number): T {
    this.checkItemIndex(index);
    return this.parent[this.from + index];
  }

  setAt(index: number, value: T): T {
    this.checkItemIndex(index);
    const old = this.parent[this.from + index];
    this.parent[this.from + index] = value;
    return old;
  }

  splice(index: number, deleteCount: number, ...items: T[]): T[] {
    const removed = this.parent.splice(this.from + index, deleteCount, ...items);
    this.to += items.length - deleteCount;
    return removed;
  }

  unshift(item: T): number {
    this.parent.splice(this.from, 0, item);
    this.to++;
    return this.length;
  }

  shift(): T | undefined {
    if (this.length === 0) return undefined;
    const [item] = this.parent.splice(this.from, 1);
    this.to--;
    return item;
  }

  includes(item: T): boolean {
    for (let i = this.from; i < this.to; i++) {
      if (this.parent[i] === item) return true;
    }
    return false;
  }

  indexOf(item: T): number {
    for (let i = this.from; i < this.to; i++) {
      if (this.parent[i] === item) return i - this.from;
    }
    return -1;
  }

  lastIndexOf(item: T): number {
    for (let i = this.to - 1; i >= this.from; i--) {
      if (this.parent[i] === item) return i - this.from;
    }
    return -1;
  }

  slice(start: number, end: number): T[] {
    return this.parent.slice(this.from + start, this.from + end);
  }

  hashCode(): number {
    let hash = 1;
    for (let i = this.from; i < this.to; i++) {
      const e = this.parent[i] as any;
      hash = 31 * hash + (e == null ? 0 : typeof e === 'number' ? Math.floor(e) : 0);
    }
    return hash;
  }

  private checkItemIndex(index: number): void {
    if (index < 0 || index >= this.length) {
      throw new Error('Index out of bounds');
    }
  }
}

export class ReversedList<T> {
  constructor(private inner: T[] | ArraySubList<T> | any) {}

  get length(): number {
    return this.size();
  }

  private isArrayInner(): boolean {
    return Array.isArray(this.inner);
  }

  private isArraySubList(): boolean {
    return this.inner instanceof ArraySubList;
  }

  private checkItemIndex(index: number): void {
    if (index < 0 || index >= this.size()) {
      throw new Error('Index out of bounds');
    }
  }

  private checkCursorIndex(index: number): void {
    if (index < 0 || index > this.size()) {
      throw new Error('Index out of bounds');
    }
  }

  get(index: number): T {
    this.checkItemIndex(index);
    const mapped = this.size() - index - 1;
    if (this.isArraySubList()) {
      return (this.inner as ArraySubList<T>).get(mapped);
    }
    return this.inner[mapped];
  }

  set(index: number, value: T): T {
    this.checkItemIndex(index);
    const mapped = this.size() - index - 1;
    if (this.isArraySubList()) {
      return (this.inner as ArraySubList<T>).setAt(mapped, value);
    }
    if (this.isArrayInner()) {
      const oldValue = this.inner[mapped];
      this.inner[mapped] = value;
      return oldValue;
    }
    const oldValue = this.inner[mapped];
    this.inner[mapped] = value;
    return oldValue;
  }

  add(item: T): boolean {
    if (this.isArrayInner()) {
      this.inner.unshift(item);
    } else if (this.isArraySubList()) {
      (this.inner as ArraySubList<T>).unshift(item);
    } else if (typeof (this.inner as any).addAt === 'function') {
      (this.inner as any).addAt(0, item);
    } else {
      this.inner.unshift(item);
    }
    return true;
  }

  push(item: T): void {
    this.add(item);
  }

  pop(): T | undefined {
    // push/pop operate on the end of the reversed view (= start of inner)
    if (this.size() === 0) return undefined;
    return this.remove(this.size() - 1);
  }

  addAt(index: number, item: T): void {
    this.checkCursorIndex(index);
    const insertAt = this.size() - index;
    if (this.isArrayInner()) {
      this.inner.splice(insertAt, 0, item);
    } else if (this.isArraySubList()) {
      (this.inner as ArraySubList<T>).splice(insertAt, 0, item);
    } else if (typeof (this.inner as any).addAt === 'function') {
      (this.inner as any).addAt(insertAt, item);
    } else if (typeof (this.inner as any).add === 'function') {
      (this.inner as any).add(insertAt, item);
    } else {
      this.inner.splice(insertAt, 0, item);
    }
  }

  addAll(collection: T[]): boolean {
    // Java: inner.addAll(0, new ReversedList<>(new ArrayList<>(collection)))
    if (collection.length === 0) return false;
    const toInsert = new ReversedList<T>(collection.slice()).toArray();
    if (this.isArrayInner()) {
      (this.inner as T[]).splice(0, 0, ...toInsert);
    } else if (this.isArraySubList()) {
      (this.inner as ArraySubList<T>).splice(0, 0, ...toInsert);
    } else {
      for (let i = toInsert.length - 1; i >= 0; i--) {
        this.add(toInsert[i]);
      }
    }
    return true;
  }

  addAllAt(index: number, collection: T[]): boolean {
    // Java: inner.addAll(size() - index, new ReversedList<>(new ArrayList<>(collection)))
    this.checkCursorIndex(index);
    if (collection.length === 0) return false;
    const toInsert = new ReversedList<T>(collection.slice()).toArray();
    const insertAt = this.size() - index;
    if (this.isArrayInner()) {
      (this.inner as T[]).splice(insertAt, 0, ...toInsert);
    } else if (this.isArraySubList()) {
      (this.inner as ArraySubList<T>).splice(insertAt, 0, ...toInsert);
    } else {
      for (let i = 0; i < toInsert.length; i++) {
        this.addAt(index + i, toInsert[i]);
      }
    }
    return true;
  }

  removeAll(collection: any[]): boolean {
    let changed = false;
    for (const item of collection) {
      changed = this.removeItem(item) || changed;
    }
    return changed;
  }

  retainAll(collection: any[]): boolean {
    let changed = false;
    for (let i = this.size() - 1; i >= 0; i--) {
      if (!collection.includes(this.get(i))) {
        this.remove(i);
        changed = true;
      }
    }
    return changed;
  }

  remove(index: number): T {
    this.checkItemIndex(index);
    const mapped = this.size() - index - 1;
    if (this.isArrayInner()) {
      return this.inner.splice(mapped, 1)[0];
    }
    if (this.isArraySubList()) {
      return (this.inner as ArraySubList<T>).splice(mapped, 1)[0];
    }
    if (typeof (this.inner as any).remove === 'function') {
      return (this.inner as any).remove(mapped);
    }
    return this.inner.splice(mapped, 1)[0];
  }

  removeItem(item: T): boolean {
    const index = this.indexOf(item);
    if (index >= 0) {
      this.remove(index);
      return true;
    }
    return false;
  }

  contains(item: any): boolean {
    if (this.isArraySubList()) {
      return (this.inner as ArraySubList<T>).includes(item);
    }
    return this.inner.contains ? this.inner.contains(item) : this.inner.includes(item);
  }

  containsAll(collection: any[]): boolean {
    for (const item of collection) {
      if (!this.contains(item)) {
        return false;
      }
    }
    return true;
  }

  indexOf(item: T): number {
    let index: number;
    if (this.isArraySubList()) {
      index = (this.inner as ArraySubList<T>).lastIndexOf(item);
    } else {
      index = this.inner.lastIndexOf(item);
    }
    return index >= 0 ? this.size() - index - 1 : -1;
  }

  lastIndexOf(item: T): number {
    let index: number;
    if (this.isArraySubList()) {
      index = (this.inner as ArraySubList<T>).indexOf(item);
    } else {
      index = this.inner.indexOf(item);
    }
    return index >= 0 ? this.size() - index - 1 : -1;
  }

  clear(): void {
    if (this.isArraySubList()) {
      (this.inner as ArraySubList<T>).length = 0;
    } else if (typeof this.inner.clear === 'function') {
      this.inner.clear();
    } else {
      this.inner.length = 0;
    }
  }

  isEmpty(): boolean {
    return this.size() === 0;
  }

  size(): number {
    return this.inner.length;
  }

  equals(obj: any): boolean {
    if (!(obj instanceof Array || obj instanceof ReversedList)) {
      return false;
    }
    const otherLen = obj instanceof ReversedList ? obj.size() : obj.length;
    if (this.size() !== otherLen) {
      return false;
    }
    for (let i = 0; i < this.size(); i++) {
      const otherVal = obj instanceof ReversedList ? obj.get(i) : obj[i];
      if (!this.objectsEquals(this.get(i), otherVal)) {
        return false;
      }
    }
    return true;
  }

  hashCode(): number {
    if (typeof this.inner.hashCode === 'function') {
      return this.inner.hashCode();
    }
    // Java ArrayList / AbstractList.hashCode over inner elements in forward order
    let hash = 1;
    if (this.isArrayInner()) {
      for (let i = 0; i < this.inner.length; i++) {
        hash = 31 * hash + this.objectHashCode(this.inner[i]);
      }
    }
    return hash;
  }

  listIterator(index?: number): ReversedIterator<T> {
    if (index !== undefined && (index < 0 || index > this.size())) {
      throw new Error('Index out of bounds');
    }
    const iterator = new ReversedIterator(this);
    if (index !== undefined) {
      iterator.index = index;
    }
    return iterator;
  }

  private objectsEquals(a: any, b: any): boolean {
    if (a === null && b === null) return true;
    if (a === null || b === null) return false;
    if (typeof a === 'object' && typeof b === 'object') {
      if (typeof a.equals === 'function') {
        return a.equals(b);
      }
    }
    return a === b;
  }

  private objectHashCode(obj: any): number {
    if (obj === null || obj === undefined) return 0;
    if (typeof obj === 'number') {
      return Math.floor(obj);
    }
    if (typeof obj === 'string') {
      let hash = 0;
      for (let i = 0; i < obj.length; i++) {
        hash = ((hash << 5) - hash + obj.charCodeAt(i)) & 0xffffffff;
      }
      return hash;
    }
    if (typeof obj === 'object' && 'hashCode' in obj) {
      return obj.hashCode();
    }
    return 0;
  }

  subList(fromIndex: number, toIndex: number): ReversedList<T> {
    this.checkCursorIndex(fromIndex);
    this.checkCursorIndex(toIndex);
    if (fromIndex > toIndex) {
      throw new Error('Index out of bounds');
    }
    const start = this.size() - toIndex;
    const end = this.size() - fromIndex;
    if (this.isArrayInner()) {
      return new ReversedList(new ArraySubList(this.inner as T[], start, end));
    }
    if (this.isArraySubList()) {
      const sub = this.inner as ArraySubList<T>;
      // Nested view: share the same parent via sliced bounds
      return new ReversedList(
        new ArraySubList((sub as any).parent, (sub as any).from + start, (sub as any).from + end)
      );
    }
    if (typeof this.inner.slice === 'function') {
      return new ReversedList(this.inner.slice(start, end));
    }
    throw new Error('UnsupportedOperationException');
  }

  toArray(array?: any[]): T[] {
    if (array !== undefined) {
      throw new Error('UnsupportedOperationException');
    }
    const result: T[] = [];
    for (let i = 0; i < this.size(); i++) {
      result[i] = this.get(i);
    }
    return result;
  }

  [Symbol.iterator](): Iterator<T> {
    let index = 0;
    const list = this;
    return {
      next(): IteratorResult<T> {
        if (index < list.size()) {
          const value = list.get(index);
          index++;
          return { value, done: false };
        }
        return { value: undefined, done: true };
      }
    };
  }

  toString(): string {
    const items: string[] = [];
    for (let i = 0; i < this.size(); i++) {
      items.push(String(this.get(i)));
    }
    return `[${items.join(', ')}]`;
  }

  [index: number]: T;
}

class ReversedIterator<T> {
  index: number = 0;
  private list: ReversedList<T>;

  constructor(list: ReversedList<T>) {
    this.list = list;
  }

  add(_e: T): void {
    throw new Error('UnsupportedOperationException');
  }

  hasNext(): boolean {
    return this.index < this.list.size();
  }

  next(): T {
    if (this.index >= this.list.size()) {
      throw new Error('NoSuchElementException');
    }
    this.index++;
    return this.list.get(this.index - 1);
  }

  nextIndex(): number {
    return this.index;
  }

  hasPrevious(): boolean {
    return this.index > 0;
  }

  previous(): T {
    if (this.index <= 0) {
      throw new Error('NoSuchElementException');
    }
    this.index--;
    return this.list.get(this.index);
  }

  previousIndex(): number {
    return this.index - 1;
  }

  remove(): void {
    throw new Error('UnsupportedOperationException');
  }

  set(_e: T): void {
    throw new Error('UnsupportedOperationException');
  }
}
