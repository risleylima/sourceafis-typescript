import { DecodedImage } from './DecodedImage';
export declare abstract class ImageDecoder {
    abstract available(): boolean;
    abstract name(): string;
    abstract decode(image: Buffer): DecodedImage;
    private static _all;
    private static get ALL();
    static decodeAny(image: Buffer): DecodedImage;
    private static formatError;
}
//# sourceMappingURL=ImageDecoder.d.ts.map