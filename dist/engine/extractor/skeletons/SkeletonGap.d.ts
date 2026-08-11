import { SkeletonMinutia } from '../../features/SkeletonMinutia';
export declare class SkeletonGap implements Comparable<SkeletonGap> {
    distance: number;
    end1: SkeletonMinutia;
    end2: SkeletonMinutia;
    compareTo(other: SkeletonGap): number;
}
interface Comparable<T> {
    compareTo(other: T): number;
}
export {};
//# sourceMappingURL=SkeletonGap.d.ts.map