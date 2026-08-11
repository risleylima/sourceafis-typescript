import { IntPoint } from './IntPoint';
export declare class BooleanMatrix {
    readonly width: number;
    readonly height: number;
    private readonly cells;
    constructor(width: number, height: number);
    constructor(size: IntPoint);
    constructor(other: BooleanMatrix);
    size(): IntPoint;
    get(x: number, y: number, fallback?: boolean): boolean;
    get(at: IntPoint, fallback?: boolean): boolean;
    set(x: number, y: number, value: boolean): void;
    set(at: IntPoint, value: boolean): void;
    invert(): void;
    merge(other: BooleanMatrix): void;
    private offset;
}
//# sourceMappingURL=BooleanMatrix.d.ts.map