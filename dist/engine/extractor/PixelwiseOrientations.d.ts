import { BlockMap } from '../primitives/BlockMap';
import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { DoubleMatrix } from '../primitives/DoubleMatrix';
import { DoublePointMatrix } from '../primitives/DoublePointMatrix';
export declare class PixelwiseOrientations {
    private static plan;
    private static maskRange;
    static compute(input: DoubleMatrix, mask: BooleanMatrix, blocks: BlockMap): DoublePointMatrix;
}
//# sourceMappingURL=PixelwiseOrientations.d.ts.map