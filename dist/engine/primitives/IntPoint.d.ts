export declare class IntPoint {
    readonly x: number;
    readonly y: number;
    static readonly ZERO: IntPoint;
    static readonly EDGE_NEIGHBORS: ReadonlyArray<IntPoint>;
    static readonly CORNER_NEIGHBORS: ReadonlyArray<IntPoint>;
    constructor(x: number, y: number);
    area(): number;
    lengthSq(): number;
    contains(other: IntPoint): boolean;
    plus(other: IntPoint): IntPoint;
    minus(other: IntPoint): IntPoint;
    negate(): IntPoint;
    toDouble(): import('./DoublePoint').DoublePoint;
    lineTo(to: IntPoint): IntPoint[];
    private fields;
    equals(other: any): boolean;
    private fieldsEquals;
    hashCode(): number;
    private objectsHash;
    private objectHashCode;
    compareTo(other: IntPoint): number;
    private compareNumbers;
    toString(): string;
    [Symbol.iterator](): Generator<IntPoint>;
}
//# sourceMappingURL=IntPoint.d.ts.map