import { Skeleton } from '../features/Skeleton';
import { IntPoint } from '../primitives/IntPoint';
import { ConsistentSkeletonRidge } from './ConsistentSkeletonRidge';
export declare class ConsistentSkeleton {
    readonly width: number;
    readonly height: number;
    readonly minutiae: IntPoint[];
    readonly ridges: ConsistentSkeletonRidge[];
    constructor(skeleton: Skeleton);
}
//# sourceMappingURL=ConsistentSkeleton.d.ts.map