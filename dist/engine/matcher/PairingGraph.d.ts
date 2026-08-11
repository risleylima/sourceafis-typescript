import { MinutiaPairPool } from './MinutiaPairPool';
import { MinutiaPair } from './MinutiaPair';
import { SearchTemplate } from '../templates/SearchTemplate';
import { Probe } from './Probe';
export declare class PairingGraph {
    readonly pool: MinutiaPairPool;
    count: number;
    tree: (MinutiaPair | null)[];
    byProbe: (MinutiaPair | null)[];
    byCandidate: (MinutiaPair | null)[];
    readonly supportList: MinutiaPair[];
    supportEnabled: boolean;
    constructor(pool: MinutiaPairPool);
    reserveProbe(probe: Probe): void;
    reserveCandidate(candidate: SearchTemplate): void;
    addPair(pair: MinutiaPair): void;
    supportPair(pair: MinutiaPair): void;
    clear(): void;
}
//# sourceMappingURL=PairingGraph.d.ts.map