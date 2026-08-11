import { IntPoint } from './IntPoint';
export declare class HistogramCube {
    readonly width: number;
    readonly height: number;
    readonly bins: number;
    private readonly counts;
    constructor(width: number, height: number, bins: number);
    constructor(size: IntPoint, bins: number);
    constrain(z: number): number;
    get(x: number, y: number, z: number): number;
    get(at: IntPoint, z: number): number;
    sum(x: number, y: number): number;
    sum(at: IntPoint): number;
    set(x: number, y: number, z: number, value: number): void;
    set(at: IntPoint, z: number, value: number): void;
    add(x: number, y: number, z: number, value: number): void;
    add(at: IntPoint, z: number, value: number): void;
    increment(x: number, y: number, z: number): void;
    increment(at: IntPoint, z: number): void;
    private offset;
}
//# sourceMappingURL=HistogramCube.d.ts.map