import { BlockMap } from '../primitives/BlockMap';
import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { DoubleMatrix } from '../primitives/DoubleMatrix';
export declare class BinarizedImage {
    static binarize(input: DoubleMatrix, baseline: DoubleMatrix, mask: BooleanMatrix, blocks: BlockMap): BooleanMatrix;
    private static removeCrosses;
    static cleanup(binary: BooleanMatrix, mask: BooleanMatrix): void;
    static invert(binary: BooleanMatrix, mask: BooleanMatrix): BooleanMatrix;
}
//# sourceMappingURL=BinarizedImage.d.ts.map