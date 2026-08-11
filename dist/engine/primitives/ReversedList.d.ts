export declare class ArraySubList<T> {
    private parent;
    private from;
    private to;
    constructor(parent: T[], from: number, to: number);
    get length(): number;
    set length(n: number);
    get(index: number): T;
    setAt(index: number, value: T): T;
    splice(index: number, deleteCount: number, ...items: T[]): T[];
    unshift(item: T): number;
    shift(): T | undefined;
    includes(item: T): boolean;
    indexOf(item: T): number;
    lastIndexOf(item: T): number;
    slice(start: number, end: number): T[];
    hashCode(): number;
    private checkItemIndex;
}
export declare class ReversedList<T> {
    private inner;
    constructor(inner: T[] | ArraySubList<T> | any);
    get length(): number;
    private isArrayInner;
    private isArraySubList;
    private checkItemIndex;
    private checkCursorIndex;
    get(index: number): T;
    set(index: number, value: T): T;
    add(item: T): boolean;
    push(item: T): void;
    pop(): T | undefined;
    addAt(index: number, item: T): void;
    addAll(collection: T[]): boolean;
    addAllAt(index: number, collection: T[]): boolean;
    removeAll(collection: any[]): boolean;
    retainAll(collection: any[]): boolean;
    remove(index: number): T;
    removeItem(item: T): boolean;
    contains(item: any): boolean;
    containsAll(collection: any[]): boolean;
    indexOf(item: T): number;
    lastIndexOf(item: T): number;
    clear(): void;
    isEmpty(): boolean;
    size(): number;
    equals(obj: any): boolean;
    hashCode(): number;
    listIterator(index?: number): ReversedIterator<T>;
    private objectsEquals;
    private objectHashCode;
    subList(fromIndex: number, toIndex: number): ReversedList<T>;
    toArray(array?: any[]): T[];
    [Symbol.iterator](): Iterator<T>;
    toString(): string;
    [index: number]: T;
}
declare class ReversedIterator<T> {
    index: number;
    private list;
    constructor(list: ReversedList<T>);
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
//# sourceMappingURL=ReversedList.d.ts.map