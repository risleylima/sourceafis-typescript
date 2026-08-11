import { FingerprintImageOptions } from './FingerprintImageOptions';
import { DoubleMatrix } from './engine/primitives/DoubleMatrix';
export declare class FingerprintImage {
    readonly dpi: number;
    readonly matrix: DoubleMatrix;
    constructor(image: Buffer, options?: FingerprintImageOptions);
    constructor(width: number, height: number, pixels: Buffer, options?: FingerprintImageOptions);
    get gray(): DoubleMatrix;
}
//# sourceMappingURL=FingerprintImage.d.ts.map