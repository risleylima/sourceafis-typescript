import { MinutiaType } from './MinutiaType';
import { FeatureMinutia } from './FeatureMinutia';
export declare class SearchMinutia {
    readonly x: number;
    readonly y: number;
    readonly direction: number;
    readonly type: MinutiaType;
    constructor(feature: FeatureMinutia);
    feature(): FeatureMinutia;
    static memory(): number;
}
//# sourceMappingURL=SearchMinutia.d.ts.map