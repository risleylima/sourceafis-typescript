import { IntPoint } from './IntPoint';
import { BlockGrid } from './BlockGrid';
export declare class BlockMap {
    readonly pixels: IntPoint;
    readonly primary: BlockGrid;
    readonly secondary: BlockGrid;
    constructor(width: number, height: number, maxBlockSize: number);
}
//# sourceMappingURL=BlockMap.d.ts.map