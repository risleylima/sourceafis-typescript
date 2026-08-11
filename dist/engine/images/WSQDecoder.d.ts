import { ImageDecoder } from './ImageDecoder';
import { DecodedImage } from './DecodedImage';
export declare class WSQDecoder extends ImageDecoder {
    available(): boolean;
    name(): string;
    decode(image: Buffer): DecodedImage;
}
//# sourceMappingURL=WSQDecoder.d.ts.map