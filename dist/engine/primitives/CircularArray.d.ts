export declare class CircularArray<T> {
    private array;
    private head;
    size: number;
    constructor(capacity: number);
    private validateItemIndex;
    private validateCursorIndex;
    private location;
    private enlarge;
    get(index: number): T;
    set(index: number, item: T): void;
    private move;
    insert(index: number, amount: number): void;
    remove(index: number, amount: number): void;
    getSize(): number;
}
//# sourceMappingURL=CircularArray.d.ts.map