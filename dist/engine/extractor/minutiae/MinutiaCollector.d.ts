import { Skeleton } from '../../features/Skeleton';
import { FeatureMinutia } from '../../features/FeatureMinutia';
import { MinutiaType } from '../../features/MinutiaType';
export declare class MinutiaCollector {
    static collectFromSkeleton(minutiae: FeatureMinutia[], skeleton: Skeleton, type: MinutiaType): void;
    static collect(ridges: Skeleton, valleys: Skeleton): FeatureMinutia[];
}
//# sourceMappingURL=MinutiaCollector.d.ts.map