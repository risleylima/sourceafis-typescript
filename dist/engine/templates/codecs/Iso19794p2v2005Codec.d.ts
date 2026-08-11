import { FeatureTemplate } from '../FeatureTemplate';
import { TemplateCodec, ExceptionHandler } from '../TemplateCodec';
export declare class Iso19794p2v2005Codec extends TemplateCodec {
    encode(templates: FeatureTemplate[]): Buffer;
    decode(serialized: Buffer, handler: ExceptionHandler): FeatureTemplate[];
    private static encodeFingerprint;
    private static decodeFingerprint;
    private static encodeMinutia;
    private static decodeMinutia;
    private static encodeAngle;
    private static decodeAngle;
    private static encodeMinutiaType;
    private static decodeMinutiaType;
}
//# sourceMappingURL=Iso19794p2v2005Codec.d.ts.map