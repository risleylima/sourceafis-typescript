import { FeatureTemplate } from './FeatureTemplate';
export interface ExceptionHandler {
    handle(exception: Error): void;
}
export declare enum TemplateFormat {
    ANSI_378_2004 = "ANSI_378_2004",
    ANSI_378_2009 = "ANSI_378_2009",
    ANSI_378_2009_AM1 = "ANSI_378_2009_AM1",
    ISO_19794_2_2005 = "ISO_19794_2_2005",
    ISO_19794_2_2011 = "ISO_19794_2_2011"
}
export declare function identifyTemplateFormat(template: Buffer): TemplateFormat | null;
export declare abstract class TemplateCodec {
    abstract encode(templates: FeatureTemplate[]): Buffer;
    abstract decode(serialized: Buffer, handler: ExceptionHandler): FeatureTemplate[];
    private static _ALL;
    static get ALL(): Map<TemplateFormat, TemplateCodec>;
}
export { Ansi378v2004Codec } from './codecs/Ansi378v2004Codec';
export { Ansi378v2009Codec } from './codecs/Ansi378v2009Codec';
export { Ansi378v2009Am1Codec } from './codecs/Ansi378v2009Am1Codec';
export { Iso19794p2v2005Codec } from './codecs/Iso19794p2v2005Codec';
export { Iso19794p2v2011Codec } from './codecs/Iso19794p2v2011Codec';
//# sourceMappingURL=TemplateCodec.d.ts.map