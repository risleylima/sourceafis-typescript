import { SearchMinutia } from '../features/SearchMinutia';
import { NeighborEdge } from '../features/NeighborEdge';
import { FeatureTemplate } from './FeatureTemplate';
export declare class SearchTemplate {
    static readonly EMPTY: SearchTemplate;
    readonly width: number;
    readonly height: number;
    readonly minutiae: SearchMinutia[];
    readonly edges: NeighborEdge[][];
    constructor();
    constructor(features: FeatureTemplate);
    features(): FeatureTemplate;
    memory(): number;
}
//# sourceMappingURL=SearchTemplate.d.ts.map