import { BlockMap } from '../primitives/BlockMap';
import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { DoubleMatrix } from '../primitives/DoubleMatrix';
export declare class OrientedSmoothing {
    private static lines;
    private static smooth;
    static parallel(input: DoubleMatrix, orientation: DoubleMatrix, mask: BooleanMatrix, blocks: BlockMap): DoubleMatrix;
    static orthogonal(input: DoubleMatrix, orientation: DoubleMatrix, mask: BooleanMatrix, blocks: BlockMap): DoubleMatrix;
}
//# sourceMappingURL=OrientedSmoothing.d.ts.map