import { Iso19794p2v2011Fingerprint } from './Iso19794p2v2011Fingerprint';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Iso19794p2v2011Template {
    private static readonly MAGIC;
    private static readonly FORMAT;
    fingerprints: Iso19794p2v2011Fingerprint[];
    constructor();
    static accepts(template: Buffer): boolean;
    static decode(template: Buffer, handler: ExceptionHandler): Iso19794p2v2011Template;
    toByteArray(): Buffer;
    private validate;
}
//# sourceMappingURL=Iso19794p2v2011Template.d.ts.map