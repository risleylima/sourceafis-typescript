import { SearchMinutia } from './SearchMinutia';
export declare class EdgeShape {
    private static readonly POLAR_CACHE_BITS;
    private static readonly POLAR_CACHE_RADIUS;
    private static POLAR_DISTANCE_CACHE;
    private static POLAR_ANGLE_CACHE;
    readonly length: number;
    readonly referenceAngle: number;
    readonly neighborAngle: number;
    constructor(length: number, referenceAngle: number, neighborAngle: number);
    constructor(reference: SearchMinutia, neighbor: SearchMinutia);
}
//# sourceMappingURL=EdgeShape.d.ts.map