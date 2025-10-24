// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

export class ReversedList<T> {
  constructor(private inner: T[] | any) {}
  
  get length(): number {
    return this.inner.length;
  }
  
  get(index: number): T {
    return this.inner[this.inner.length - index - 1];
  }
  
  set(index: number, value: T): T {
    const oldValue = this.inner[this.inner.length - index - 1];
    this.inner[this.inner.length - index - 1] = value;
    return oldValue;
  }
  
  // Método add() equivalente ao Java original
  // Java: inner.add(0, item) - sempre adiciona no índice 0 da lista inner
  add(item: T): boolean {
    if (Array.isArray(this.inner)) {
      this.inner.unshift(item);
    } else {
      // Para CircularList, usar addAt(0, item) - adiciona no INÍCIO
      if (typeof (this.inner as any).addAt === 'function') {
        (this.inner as any).addAt(0, item);
      } else {
        // Fallback para arrays normais
        this.inner.unshift(item);
      }
    }
    return true;
  }
  
  // Método push() para compatibilidade com código existente
  // ReversedList.push() deve adicionar ao final de reversedList,
  // que corresponde ao INÍCIO de inner list
  // Em Java: inner.add(0, item)
  push(item: T): void {
    if (Array.isArray(this.inner)) {
      this.inner.unshift(item);
    } else {
      // Para CircularList, usar addAt(0) para adicionar no início
      if (typeof (this.inner as any).addAt === 'function') {
        (this.inner as any).addAt(0, item);
      } else {
        // Fallback: adicionar no início manualmente
        const newArray = [item];
        const innerLength = (this.inner as any).length || 0;
        for (let i = 0; i < innerLength; i++) {
          newArray.push((this.inner as any)[i]);
        }
        this.inner = newArray as any;
      }
    }
  }
  
  // Método pop() para compatibilidade com código existente
  pop(): T | undefined {
    if (this.inner.length === 0) return undefined;
    if (Array.isArray(this.inner)) {
      return this.inner.shift();
    }
    // Para CircularList, usar o método pop
    if (typeof (this.inner as any).pop === 'function') {
      return (this.inner as any).pop();
    }
    // Fallback: remover primeiro elemento manualmente
    const innerLength = (this.inner as any).length || 0;
    if (innerLength > 0) {
      const item = (this.inner as any)[0];
      for (let i = 0; i < innerLength - 1; i++) {
        (this.inner as any)[i] = (this.inner as any)[i + 1];
      }
      (this.inner as any).length--;
      return item;
    }
    return undefined;
  }
  
  // Método add(index, item) equivalente ao Java original
  addAt(index: number, item: T): void {
    if (Array.isArray(this.inner)) {
      this.inner.splice(this.inner.length - index, 0, item);
    } else {
      // Para CircularList, usar add(size() - index, item)
      if (typeof (this.inner as any).add === 'function') {
        (this.inner as any).add(this.inner.length - index, item);
      } else {
        // Fallback para arrays normais
        this.inner.splice(this.inner.length - index, 0, item);
      }
    }
  }

  addAll(collection: T[]): boolean {
    // Java: inner.addAll(0, new ReversedList<>(new ArrayList<>(collection)))
    const reversedCollection = new ReversedList<T>(collection.slice());
    for (let i = 0; i < reversedCollection.size(); i++) {
      this.addAt(0, reversedCollection.get(i));
    }
    return collection.length > 0;
  }

  addAllAt(index: number, collection: T[]): boolean {
    // Java: inner.addAll(size() - index, new ReversedList<>(new ArrayList<>(collection)))
    const reversedCollection = new ReversedList<T>(collection.slice());
    for (let i = 0; i < reversedCollection.size(); i++) {
      this.addAt(index + i, reversedCollection.get(i));
    }
    return collection.length > 0;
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
  
  // Método remove(index) equivalente ao Java original
  remove(index: number): T {
    if (Array.isArray(this.inner)) {
      const removedIndex = this.inner.length - index - 1;
      return this.inner.splice(removedIndex, 1)[0];
    } else {
      // Para CircularList, usar remove(size() - index - 1)
      if (typeof (this.inner as any).remove === 'function') {
        return (this.inner as any).remove(this.inner.length - index - 1);
      } else {
        // Fallback para arrays normais
        const removedIndex = this.inner.length - index - 1;
        return this.inner.splice(removedIndex, 1)[0];
      }
    }
  }
  
  // Método remove(item) equivalente ao Java original
  removeItem(item: T): boolean {
    const index = this.indexOf(item);
    if (index >= 0) {
      this.remove(index);
      return true;
    }
    return false;
  }
  
  // Método contains() equivalente ao Java original
  contains(item: any): boolean {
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
  
  // Método indexOf() equivalente ao Java original
  indexOf(item: T): number {
    const index = this.inner.lastIndexOf(item);
    return index >= 0 ? this.inner.length - index - 1 : -1;
  }
  
  // Método lastIndexOf() equivalente ao Java original
  lastIndexOf(item: T): number {
    const index = this.inner.indexOf(item);
    return index >= 0 ? this.inner.length - index - 1 : -1;
  }
  
  // Método clear() equivalente ao Java original
  clear(): void {
    this.inner.length = 0;
  }
  
  // Método isEmpty() equivalente ao Java original
  isEmpty(): boolean {
    return this.inner.length === 0;
  }

  // Método size() equivalente ao Java original
  size(): number {
    return this.inner.length;
  }

  // Método equals() equivalente ao Java original
  equals(obj: any): boolean {
    if (!(obj instanceof Array || obj instanceof ReversedList)) {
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

  // Método hashCode() equivalente ao Java original
  hashCode(): number {
    return this.inner.hashCode ? this.inner.hashCode() : this.objectHashCode(this.inner);
  }

  // Método listIterator() equivalente ao Java original
  listIterator(index?: number): ReversedIterator<T> {
    if (index !== undefined && (index < 0 || index > this.size())) {
      throw new Error("IndexOutOfBoundsException");
    }
    const iterator = new ReversedIterator(this);
    if (index !== undefined) {
      iterator.index = index;
    }
    return iterator;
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
  
  // Método subList() equivalente ao Java original
  subList(fromIndex: number, toIndex: number): ReversedList<T> {
    const start = this.inner.length - toIndex;
    const end = this.inner.length - fromIndex;
    return new ReversedList(this.inner.slice(start, end));
  }
  
  // Método toArray() equivalente ao Java original
  toArray(): T[] {
    const result: T[] = [];
    for (let i = 0; i < this.inner.length; i++) {
      result[i] = this.get(i);
    }
    return result;
  }
  
  // Iterator equivalente ao Java original
  [Symbol.iterator](): Iterator<T> {
    let index = 0;
    const inner = this.inner;
    return {
      next(): IteratorResult<T> {
        if (index < inner.length) {
          const value = inner[inner.length - index - 1];
          index++;
          return { value, done: false };
        }
        return { value: undefined, done: true };
      }
    };
  }
  
  // Método toString() equivalente ao Java original
  toString(): string {
    const items: string[] = [];
    for (let i = 0; i < this.inner.length; i++) {
      items.push(String(this.get(i)));
    }
    return `[${items.join(', ')}]`;
  }
  
  // Indexador numérico para acesso compatível com array
  [index: number]: T;
}

// Classe ReversedIterator implementando ListIterator<T>
class ReversedIterator<T> {
  index: number = 0;
  private list: ReversedList<T>;

  constructor(list: ReversedList<T>) {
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

