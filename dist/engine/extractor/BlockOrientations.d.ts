import { BlockMap } from '../primitives/BlockMap';
import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { DoubleMatrix } from '../primitives/DoubleMatrix';
export declare class BlockOrientations {
    private static aggregate;
    private static smooth;
    private static angles;
    static compute(image: DoubleMatrix, mask: BooleanMatrix, blocks: BlockMap): DoubleMatrix;
}
//# sourceMappingURL=BlockOrientations.d.ts.map