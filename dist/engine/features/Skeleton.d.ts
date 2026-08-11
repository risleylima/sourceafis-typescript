import { IntPoint } from '../primitives/IntPoint';
import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { SkeletonType } from './SkeletonType';
import { SkeletonMinutia } from './SkeletonMinutia';
export declare class Skeleton {
    readonly type: SkeletonType;
    readonly size: IntPoint;
    readonly minutiae: SkeletonMinutia[];
    constructor(type: SkeletonType, size: IntPoint);
    addMinutia(minutia: SkeletonMinutia): void;
    removeMinutia(minutia: SkeletonMinutia): void;
    shadow(): BooleanMatrix;
}
//# sourceMappingURL=Skeleton.d.ts.map