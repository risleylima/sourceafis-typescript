import { BlockMap } from '../primitives/BlockMap';
import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { HistogramCube } from '../primitives/HistogramCube';
export declare class SegmentationMask {
    private static filter;
    static compute(blocks: BlockMap, histogram: HistogramCube): BooleanMatrix;
    static pixelwise(mask: BooleanMatrix, blocks: BlockMap): BooleanMatrix;
    private static shrink;
    static inner(outer: BooleanMatrix): BooleanMatrix;
}
//# sourceMappingURL=SegmentationMask.d.ts.map