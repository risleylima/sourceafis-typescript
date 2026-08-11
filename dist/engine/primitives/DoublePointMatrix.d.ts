import { IntPoint } from './IntPoint';
import { DoublePoint } from './DoublePoint';
export declare class DoublePointMatrix {
    readonly width: number;
    readonly height: number;
    private readonly vectors;
    constructor(width: number, height: number);
    constructor(size: IntPoint);
    size(): IntPoint;
    get(x: number, y: number): DoublePoint;
    get(at: IntPoint): DoublePoint;
    set(x: number, y: number, px: number, py: number): void;
    set(x: number, y: number, point: DoublePoint): void;
    set(at: IntPoint, point: DoublePoint): void;
    add(x: number, y: number, px: number, py: number): void;
    add(x: number, y: number, point: DoublePoint): void;
    add(at: IntPoint, point: DoublePoint): void;
    private offset;
}
//# sourceMappingURL=DoublePointMatrix.d.ts.map