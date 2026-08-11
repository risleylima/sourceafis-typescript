import { ImageDecoder } from './ImageDecoder';
import { DecodedImage } from './DecodedImage';
export declare class SharpImageDecoder extends ImageDecoder {
    available(): boolean;
    name(): string;
    decode(image: Buffer): DecodedImage;
}
//# sourceMappingURL=SharpImageDecoder.d.ts.map