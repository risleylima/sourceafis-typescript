import { BlockMap } from '../primitives/BlockMap';
import { DoubleMatrix } from '../primitives/DoubleMatrix';
import { HistogramCube } from '../primitives/HistogramCube';
export declare class LocalHistograms {
    static create(blocks: BlockMap, image: DoubleMatrix): HistogramCube;
    static smooth(blocks: BlockMap, input: HistogramCube): HistogramCube;
}
//# sourceMappingURL=LocalHistograms.d.ts.map