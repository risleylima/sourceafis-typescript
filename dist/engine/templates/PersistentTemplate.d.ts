import { FeatureTemplate } from './FeatureTemplate';
export declare class PersistentTemplate {
    version: string;
    width: number;
    height: number;
    positionsX: number[];
    positionsY: number[];
    directions: number[];
    types: string;
    constructor();
    constructor(features: FeatureTemplate);
    mutable(): FeatureTemplate;
    validate(): void;
}
//# sourceMappingURL=PersistentTemplate.d.ts.map