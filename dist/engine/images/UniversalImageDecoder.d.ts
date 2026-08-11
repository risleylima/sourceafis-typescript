import { ImageDecoder } from './ImageDecoder';
import { DecodedImage } from './DecodedImage';
export declare class UniversalImageDecoder extends ImageDecoder {
    available(): boolean;
    name(): string;
    decode(image: Buffer): DecodedImage;
    private decodePNG;
    private decodeJPEG;
    private decodeBMP;
    private convertToDecodedImage;
}
//# sourceMappingURL=UniversalImageDecoder.d.ts.map