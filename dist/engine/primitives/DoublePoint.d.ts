import { IntPoint } from './IntPoint';
export declare class DoublePoint {
    readonly x: number;
    readonly y: number;
    static readonly ZERO: DoublePoint;
    constructor(x: number, y: number);
    add(other: DoublePoint): DoublePoint;
    negate(): DoublePoint;
    multiply(factor: number): DoublePoint;
    round(): IntPoint;
}
//# sourceMappingURL=DoublePoint.d.ts.map