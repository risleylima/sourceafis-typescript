import { Skeleton } from '../../features/Skeleton';
import { SkeletonType } from '../../features/SkeletonType';
import { BooleanMatrix } from '../../primitives/BooleanMatrix';
export declare class SkeletonTracing {
    private static findMinutiae;
    private static linkNeighboringMinutiae;
    private static minutiaCenters;
    private static traceRidges;
    private static fixLinkingGaps;
    static trace(thinned: BooleanMatrix, type: SkeletonType): Skeleton;
}
//# sourceMappingURL=SkeletonTracing.d.ts.map