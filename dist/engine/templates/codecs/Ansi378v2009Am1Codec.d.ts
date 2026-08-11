import { FeatureTemplate } from '../FeatureTemplate';
import { TemplateCodec, ExceptionHandler } from '../TemplateCodec';
export declare class Ansi378v2009Am1Codec extends TemplateCodec {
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
//# sourceMappingURL=Ansi378v2009Am1Codec.d.ts.map