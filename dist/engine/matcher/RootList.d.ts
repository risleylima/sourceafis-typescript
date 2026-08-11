import { MinutiaPairPool } from './MinutiaPairPool';
import { MinutiaPair } from './MinutiaPair';
export declare class RootList {
    readonly pool: MinutiaPairPool;
    count: number;
    readonly pairs: (MinutiaPair | null)[];
    readonly duplicates: Set<number>;
    constructor(pool: MinutiaPairPool);
    add(pair: MinutiaPair): void;
    discard(): void;
}
//# sourceMappingURL=RootList.d.ts.map