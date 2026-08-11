export declare class CircularList<T> {
    private readonly inner;
    constructor();
    get length(): number;
    set length(value: number);
    get(index: number): T;
    set(index: number, value: T): T;
    push(...items: T[]): number;
    pop(): T | undefined;
    [index: number]: T;
    [Symbol.iterator](): Iterator<T>;
    listIterator(index?: number): ArrayIterator<T>;
    map<U>(callbackfn: (value: T, index: number, array: T[]) => U, thisArg?: any): U[];
    forEach(callbackfn: (value: T, index: number, array: T[]) => void, thisArg?: any): void;
    add(item: T): boolean;
    addAt(index: number, item: T): void;
    addAll(collection: T[]): boolean;
    addAllAt(index: number, collection: T[]): boolean;
    remove(index: number): T;
    removeItem(item: any): boolean;
    contains(item: any): boolean;
    containsAll(collection: any[]): boolean;
    removeAll(collection: any[]): boolean;
    retainAll(collection: any[]): boolean;
    indexOf(item: any): number;
    lastIndexOf(item: any): number;
    clear(): void;
    isEmpty(): boolean;
    size(): number;
    equals(obj: any): boolean;
    hashCode(): number;
    toArray(): any[];
    subList(_fromIndex: number, _toIndex: number): any;
    toString(): string;
    private objectsEquals;
    private objectHashCode;
    static createProxy<T>(): CircularList<T>;
}
export declare function createCircularList<T>(): CircularList<T>;
declare class ArrayIterator<T> {
    index: number;
    private list;
    constructor(list: CircularList<T>);
    add(_e: T): void;
    hasNext(): boolean;
    next(): T;
    nextIndex(): number;
    hasPrevious(): boolean;
    previous(): T;
    previousIndex(): number;
    remove(): void;
    set(_e: T): void;
}
export {};
//# sourceMappingURL=CircularList.d.ts.map