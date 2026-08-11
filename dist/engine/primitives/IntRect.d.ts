import { IntPoint } from './IntPoint';
export declare class IntRect {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
    constructor(x: number, y: number, width: number, height: number);
    constructor(size: IntPoint);
    static fromSize(size: IntPoint): IntRect;
    static between(startX: number, startY: number, endX: number, endY: number): IntRect;
    static between(start: IntPoint, end: IntPoint): IntRect;
    static around(x: number, y: number, radius: number): IntRect;
    static around(center: IntPoint, radius: number): IntRect;
    left(): number;
    top(): number;
    right(): number;
    bottom(): number;
    area(): number;
    center(): IntPoint;
    intersect(other: IntRect): IntRect;
    move(delta: IntPoint): IntRect;
    private fields;
    equals(other: any): boolean;
    private fieldsEquals;
    hashCode(): number;
    private objectsHash;
    private objectHashCode;
    toString(): string;
    [Symbol.iterator](): Generator<IntPoint>;
}
//# sourceMappingURL=IntRect.d.ts.map