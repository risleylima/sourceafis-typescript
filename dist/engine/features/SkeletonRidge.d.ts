import { IntPoint } from '../primitives/IntPoint';
import { SkeletonMinutia } from './SkeletonMinutia';
import { ReversedList } from '../primitives/ReversedList';
export declare class SkeletonRidge {
    readonly points: IntPoint[] | ReversedList<IntPoint>;
    readonly reversed: SkeletonRidge;
    private startMinutia;
    private endMinutia;
    constructor(reversed?: SkeletonRidge);
    start(): SkeletonMinutia | null;
    start(value: SkeletonMinutia | null): void;
    end(): SkeletonMinutia | null;
    end(value: SkeletonMinutia | null): void;
    detach(): void;
    direction(): number;
}
//# sourceMappingURL=SkeletonRidge.d.ts.map