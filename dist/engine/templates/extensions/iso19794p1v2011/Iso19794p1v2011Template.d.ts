import { Iso19794p1v2011Modality } from './Iso19794p1v2011Modality';
import { Iso19794p1v2011Sample } from './Iso19794p1v2011Sample';
import { Iso19794p1v2011Format } from './Iso19794p1v2011Format';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Iso19794p1v2011Template {
    static accepts(template: Buffer): boolean;
    modality: Iso19794p1v2011Modality | null;
    versionMajor: number;
    versionMinor: number;
    extra: Buffer | null;
    samples: Iso19794p1v2011Sample[];
    constructor();
    static decode(template: Buffer, handler: ExceptionHandler, format: Iso19794p1v2011Format): Iso19794p1v2011Template;
    toByteArray(format: Iso19794p1v2011Format): Buffer;
    private measure;
    private validate;
}
//# sourceMappingURL=Iso19794p1v2011Template.d.ts.map