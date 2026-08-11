import { IntPoint } from '../primitives/IntPoint';
import { MinutiaType } from './MinutiaType';
export declare class FeatureMinutia {
    readonly x: number;
    readonly y: number;
    readonly direction: number;
    readonly type: MinutiaType;
    constructor(position: IntPoint, direction: number, type: MinutiaType);
    get position(): IntPoint;
}
//# sourceMappingURL=FeatureMinutia.d.ts.map