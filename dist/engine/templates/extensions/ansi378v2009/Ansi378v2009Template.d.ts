import { Ansi378v2009Fingerprint } from './Ansi378v2009Fingerprint';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Ansi378v2009Template {
    private static readonly MAGIC;
    vendorId: number;
    subformat: number;
    sensorCertified: boolean;
    sensorId: number;
    fingerprints: Ansi378v2009Fingerprint[];
    constructor();
    static accepts(template: Buffer): boolean;
    static decode(template: Buffer, handler: ExceptionHandler): Ansi378v2009Template;
    toByteArray(): Buffer;
    private measure;
    private validate;
}
//# sourceMappingURL=Ansi378v2009Template.d.ts.map