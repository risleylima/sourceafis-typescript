import { PairingGraph } from '../matcher/PairingGraph';
import { ConsistentMinutiaPair } from './ConsistentMinutiaPair';
import { ConsistentEdgePair } from './ConsistentEdgePair';
export declare class ConsistentPairingGraph {
    readonly root: ConsistentMinutiaPair;
    readonly tree: ConsistentEdgePair[];
    readonly support: ConsistentEdgePair[];
    constructor(pairing: PairingGraph);
}
//# sourceMappingURL=ConsistentPairingGraph.d.ts.map