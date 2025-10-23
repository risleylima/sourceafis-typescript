// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { CircularArray } from './CircularArray';

export class CircularList<T> {
  private readonly inner: CircularArray<T>;
  
  constructor() {
    this.inner = new CircularArray<T>(16);
  }
  
  get length(): number {
    return this.inner.size;
  }
  
  set length(value: number) {
    if (value < this.inner.size) {
      this.inner.remove(value, this.inner.size - value);
    }
  }
  
  get(index: number): T {
    return this.inner.get(index);
  }
  
  set(index: number, value: T): T {
    const previous = this.get(index);
    this.inner.set(index, value);
    return previous;
  }
  
  push(...items: T[]): number {
    for (const item of items) {
      this.inner.insert(this.inner.size, 1);
      this.inner.set(this.inner.size - 1, item);
    }
    return this.inner.size;
  }
  
  pop(): T | undefined {
    if (this.inner.size === 0) return undefined;
    const item = this.inner.get(this.inner.size - 1);
    this.inner.remove(this.inner.size - 1, 1);
    return item;
  }
  
  [index: number]: T;
  
  [Symbol.iterator](): Iterator<T> {
    let index = 0;
    const inner = this.inner;
    return {
      next(): IteratorResult<T> {
        if (index < inner.size) {
          return { value: inner.get(index++), done: false };
        }
        return { value: undefined, done: true };
      }
    };
  }

  listIterator(index?: number): ArrayIterator<T> {
    const iterator = new ArrayIterator(this);
    if (index !== undefined) {
      // this.inner.validateCursorIndex(index); // Comentado pois validateCursorIndex é private
      iterator.index = index;
    }
    return iterator;
  }
  
  map<U>(callbackfn: (value: T, index: number, array: T[]) => U, thisArg?: any): U[] {
    const result: U[] = [];
    for (let i = 0; i < this.inner.size; i++) {
      result.push(callbackfn.call(thisArg, this.inner.get(i), i, this as any));
    }
    return result;
  }
  
  forEach(callbackfn: (value: T, index: number, array: T[]) => void, thisArg?: any): void {
    for (let i = 0; i < this.inner.size; i++) {
      callbackfn.call(thisArg, this.inner.get(i), i, this as any);
    }
  }
  
  // Métodos básicos para compatibilidade com Java
  add(item: T): boolean {
    this.inner.insert(this.inner.size, 1);
    this.inner.set(this.inner.size - 1, item);
    return true;
  }
  
  addAt(index: number, item: T): void {
    this.inner.insert(index, 1);
    this.inner.set(index, item);
  }

  addAll(collection: T[]): boolean {
    for (const item of collection) {
      this.add(item);
    }
    return collection.length > 0;
  }

  addAllAt(index: number, collection: T[]): boolean {
    this.inner.insert(index, collection.length);
    for (const item of collection) {
      this.inner.set(index, item);
      index++;
    }
    return collection.length > 0;
  }
  
  remove(index: number): T {
    const result = this.inner.get(index);
    this.inner.remove(index, 1);
    return result;
  }
  
  removeItem(item: any): boolean {
    const index = this.indexOf(item);
    if (index >= 0) {
      this.remove(index);
      return true;
    }
    return false;
  }
  
  contains(item: any): boolean {
    for (let i = 0; i < this.size(); i++) {
      if (this.objectsEquals(this.get(i), item)) {
        return true;
      }
    }
    return false;
  }

  containsAll(collection: any[]): boolean {
    for (const item of collection) {
      if (!this.contains(item)) {
        return false;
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
  
  indexOf(item: any): number {
    for (let i = 0; i < this.size(); i++) {
      if (this.objectsEquals(this.get(i), item)) {
        return i;
      }
    }
    return -1;
  }

  lastIndexOf(item: any): number {
    for (let i = this.size() - 1; i >= 0; i--) {
      if (this.objectsEquals(this.get(i), item)) {
        return i;
      }
    }
    return -1;
  }
  
  clear(): void {
    this.inner.remove(0, this.inner.size);
  }
  
  isEmpty(): boolean {
    return this.size() === 0;
  }
  
  size(): number {
    return this.inner.size;
  }
  
  equals(obj: any): boolean {
    if (!(obj instanceof Array || obj instanceof CircularList)) {
      return false;
    }
    const other = obj as any[];
    if (this.size() !== other.length) {
      return false;
    }
    for (let i = 0; i < this.size(); i++) {
      if (!this.objectsEquals(this.get(i), other[i])) {
        return false;
      }
    }
    return true;
  }

  hashCode(): number {
    let hash = 1;
    for (let i = 0; i < this.size(); i++) {
      hash = 31 * hash + this.objectHashCode(this.inner.get(i));
    }
    return hash;
  }

  toArray(): any[] {
    const array: any[] = new Array(this.size());
    for (let i = 0; i < this.size(); i++) {
      array[i] = this.get(i);
    }
    return array;
  }

  subList(_fromIndex: number, _toIndex: number): any {
    throw new Error("UnsupportedOperationException");
  }

  toString(): string {
    const items: string[] = [];
    for (let i = 0; i < this.inner.size; i++) {
      if (i > 0) {
        items.push(", ");
      }
      items.push(String(this.inner.get(i)));
    }
    return `[${items.join('')}]`;
  }

  // Métodos auxiliares para compatibilidade com Java Objects.equals() e Objects.hashCode()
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
    if (obj === null) return 0;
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
  
  // Acesso via índice
  static createProxy<T>(): CircularList<T> {
    const list = new CircularList<T>();
    return new Proxy(list, {
      get(target, prop) {
        if (typeof prop === 'string') {
          const index = parseInt(prop, 10);
          if (!isNaN(index) && index >= 0 && index < target.inner.size) {
            return target.inner.get(index);
          }
        }
        return (target as any)[prop];
      },
      set(target, prop, value) {
        if (typeof prop === 'string') {
          const index = parseInt(prop, 10);
          if (!isNaN(index) && index >= 0 && index < target.inner.size) {
            target.inner.set(index, value);
            return true;
          }
        }
        (target as any)[prop] = value;
        return true;
      }
    });
  }
}

// Factory para criar CircularList com proxy
export function createCircularList<T>(): CircularList<T> {
  return CircularList.createProxy<T>();
}

// Classe ArrayIterator implementando ListIterator<T>
class ArrayIterator<T> {
  index: number = 0;
  private list: CircularList<T>;

  constructor(list: CircularList<T>) {
    this.list = list;
  }

  add(_e: T): void {
    throw new Error("UnsupportedOperationException");
  }

  hasNext(): boolean {
    return this.index < this.list.size();
  }

  next(): T {
    if (this.index >= this.list.size()) {
      throw new Error("NoSuchElementException");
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
      throw new Error("NoSuchElementException");
    }
    this.index--;
    return this.list.get(this.index);
  }

  previousIndex(): number {
    return this.index - 1;
  }

  remove(): void {
    throw new Error("UnsupportedOperationException");
  }

  set(_e: T): void {
    throw new Error("UnsupportedOperationException");
  }
}