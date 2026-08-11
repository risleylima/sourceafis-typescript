import { EdgeShape } from '../features/EdgeShape';
import { IndexedEdge } from '../features/IndexedEdge';
import { SearchTemplate } from '../templates/SearchTemplate';
export declare class EdgeHashes {
    private static readonly COMPLEMENTARY_MAX_ANGLE_ERROR;
    static hash(edge: EdgeShape): number;
    static matching(probe: EdgeShape, candidate: EdgeShape): boolean;
    private static coverage;
    static build(template: SearchTemplate): Map<number, IndexedEdge[]>;
}
//# sourceMappingURL=EdgeHashes.d.ts.map