import { NeighborEdge } from '../features/NeighborEdge';
import { MinutiaPair } from './MinutiaPair';
import { PairingGraph } from './PairingGraph';
import { MinutiaPairQueue } from './MatcherThread';
export declare class EdgeSpider {
    private static readonly COMPLEMENTARY_MAX_ANGLE_ERROR;
    private static matchPairs;
    private static collectEdges;
    private static skipPaired;
    static crawl(pedges: NeighborEdge[][], cedges: NeighborEdge[][], pairing: PairingGraph, root: MinutiaPair, queue: MinutiaPairQueue): void;
}
//# sourceMappingURL=EdgeSpider.d.ts.map