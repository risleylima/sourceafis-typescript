// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

export class CircularArray<T> {
  private array: (T | null)[];
  private head: number = 0;
  size: number = 0; // Público para acesso do CircularList

  constructor(capacity: number) {
    this.array = new Array(capacity).fill(null);
  }

  private validateItemIndex(index: number): void {
    if (index < 0 || index >= this.size) {
      throw new Error('Index out of bounds');
    }
  }

  private validateCursorIndex(index: number): void {
    if (index < 0 || index > this.size) {
      throw new Error('Index out of bounds');
    }
  }

  private location(index: number): number {
    return this.head + index < this.array.length
      ? this.head + index
      : this.head + index - this.array.length;
  }

  private enlarge(): void {
    const enlarged: (T | null)[] = new Array(2 * this.array.length).fill(null);
    for (let i = 0; i < this.size; i++) {
      enlarged[i] = this.array[this.location(i)];
    }
    this.array = enlarged;
    this.head = 0;
  }

  get(index: number): T {
    this.validateItemIndex(index);
    return this.array[this.location(index)] as T;
  }

  set(index: number, item: T): void {
    this.validateItemIndex(index);
    this.array[this.location(index)] = item;
  }

  private move(from: number, to: number, length: number): void {
    if (from < to) {
      for (let i = length - 1; i >= 0; i--) {
        this.set(to + i, this.get(from + i));
      }
    } else if (from > to) {
      for (let i = 0; i < length; i++) {
        this.set(to + i, this.get(from + i));
      }
    }
  }

  insert(index: number, amount: number): void {
    this.validateCursorIndex(index);
    if (amount < 0) {
      throw new Error('Amount cannot be negative');
    }
    while (this.size + amount > this.array.length) {
      this.enlarge();
    }
    if (2 * index >= this.size) {
      this.size += amount;
      this.move(index, index + amount, this.size - amount - index);
    } else {
      this.head -= amount;
      this.size += amount;
      if (this.head < 0) {
        this.head += this.array.length;
      }
      this.move(amount, 0, index);
    }
    for (let i = 0; i < amount; i++) {
      this.set(index + i, null as any);
    }
  }

  remove(index: number, amount: number): void {
    this.validateCursorIndex(index);
    if (amount < 0) {
      throw new Error('Amount cannot be negative');
    }
    this.validateCursorIndex(index + amount);
    if (2 * index >= this.size - amount) {
      this.move(index + amount, index, this.size - amount - index);
      for (let i = 0; i < amount; i++) {
        this.set(this.size - i - 1, null as any);
      }
      this.size -= amount;
    } else {
      this.move(0, amount, index);
      for (let i = 0; i < amount; i++) {
        this.set(i, null as any);
      }
      this.head += amount;
      this.size -= amount;
      if (this.head >= this.array.length) {
        this.head -= this.array.length;
      }
    }
  }

  getSize(): number {
    return this.size;
  }
}
