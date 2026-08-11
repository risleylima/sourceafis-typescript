import { IntPoint } from './IntPoint';
export declare class IntMatrix {
    readonly width: number;
    readonly height: number;
    private readonly array;
    constructor(width: number, height: number);
    constructor(size: IntPoint);
    size(): IntPoint;
    get(x: number, y: number): number;
    get(at: IntPoint): number;
    set(x: number, y: number, value: number): void;
    set(at: IntPoint, value: number): void;
    private offset;
}
//# sourceMappingURL=IntMatrix.d.ts.map