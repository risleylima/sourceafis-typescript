import { Ansi378v2009Am1Fingerprint } from './Ansi378v2009Am1Fingerprint';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Ansi378v2009Am1Template {
    private static readonly MAGIC;
    vendorId: number;
    subformat: number;
    sensorCertified: boolean;
    sensorId: number;
    fingerprints: Ansi378v2009Am1Fingerprint[];
    constructor();
    static accepts(template: Buffer): boolean;
    static decode(template: Buffer, handler: ExceptionHandler): Ansi378v2009Am1Template;
    toByteArray(): Buffer;
    private measure;
    private validate;
}
//# sourceMappingURL=Ansi378v2009Am1Template.d.ts.map