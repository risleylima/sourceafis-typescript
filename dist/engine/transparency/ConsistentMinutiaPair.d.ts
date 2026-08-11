import { MinutiaPair } from '../matcher/MinutiaPair';
export declare class ConsistentMinutiaPair {
    readonly probe: number;
    readonly candidate: number;
    constructor(probe: number, candidate: number);
    static roots(count: number, roots: (MinutiaPair | null)[]): ConsistentMinutiaPair[];
}
//# sourceMappingURL=ConsistentMinutiaPair.d.ts.map