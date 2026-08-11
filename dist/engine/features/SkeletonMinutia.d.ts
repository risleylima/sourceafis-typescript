import { IntPoint } from '../primitives/IntPoint';
import { SkeletonRidge } from './SkeletonRidge';
export declare class SkeletonMinutia {
    readonly position: IntPoint;
    readonly ridges: SkeletonRidge[];
    constructor(position: IntPoint);
    attachStart(ridge: SkeletonRidge): void;
    detachStart(ridge: SkeletonRidge): void;
    toString(): string;
}
//# sourceMappingURL=SkeletonMinutia.d.ts.map