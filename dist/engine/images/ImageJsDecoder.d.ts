import { ImageDecoder } from './ImageDecoder';
import { DecodedImage } from './DecodedImage';
export declare class ImageJsDecoder extends ImageDecoder {
    available(): boolean;
    name(): string;
    decode(image: Buffer): DecodedImage;
}
//# sourceMappingURL=ImageJsDecoder.d.ts.map