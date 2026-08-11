import { IntPoint } from './IntPoint';
export declare class DoubleMatrix {
    readonly width: number;
    readonly height: number;
    private readonly cells;
    constructor(width: number, height: number);
    constructor(size: IntPoint);
    size(): IntPoint;
    get(x: number, y: number): number;
    get(at: IntPoint): number;
    set(x: number, y: number, value: number): void;
    set(at: IntPoint, value: number): void;
    add(x: number, y: number, value: number): void;
    add(at: IntPoint, value: number): void;
    multiply(x: number, y: number, value: number): void;
    multiply(at: IntPoint, value: number): void;
    private offset;
}
//# sourceMappingURL=DoubleMatrix.d.ts.map