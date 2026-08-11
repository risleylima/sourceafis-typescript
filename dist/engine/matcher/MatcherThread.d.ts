import { MinutiaPairPool } from './MinutiaPairPool';
import { RootList } from './RootList';
import { PairingGraph } from './PairingGraph';
import { MinutiaPair } from './MinutiaPair';
import { ScoringData } from './ScoringData';
declare class MinutiaPairQueue {
    private items;
    add(pair: MinutiaPair): void;
    remove(): MinutiaPair | undefined;
    isEmpty(): boolean;
    peek(): MinutiaPair | undefined;
}
export declare class MatcherThread {
    private static instance;
    static current(): MatcherThread;
    static kill(): void;
    readonly pool: MinutiaPairPool;
    readonly roots: RootList;
    readonly pairing: PairingGraph;
    readonly queue: MinutiaPairQueue;
    readonly score: ScoringData;
}
export { MinutiaPairQueue };
//# sourceMappingURL=MatcherThread.d.ts.map