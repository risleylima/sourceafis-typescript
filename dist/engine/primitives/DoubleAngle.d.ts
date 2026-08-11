import { DoublePoint } from './DoublePoint';
import { IntPoint } from './IntPoint';
export declare class DoubleAngle {
    static readonly PI2: number;
    static readonly INV_PI2: number;
    static readonly HALF_PI: number;
    static toVector(angle: number): DoublePoint;
    static atan(vector: DoublePoint): number;
    static atan(vector: IntPoint): number;
    static atan(center: IntPoint, point: IntPoint): number;
    static toOrientation(angle: number): number;
    static fromOrientation(angle: number): number;
    static add(start: number, delta: number): number;
    static bucketCenter(bucket: number, resolution: number): number;
    static quantize(angle: number, resolution: number): number;
    static opposite(angle: number): number;
    static distance(first: number, second: number): number;
    static difference(first: number, second: number): number;
    static complementary(angle: number): number;
    static normalized(angle: number): boolean;
}
//# sourceMappingURL=DoubleAngle.d.ts.map