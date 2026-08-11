import { Ansi378v2004Fingerprint } from './Ansi378v2004Fingerprint';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Ansi378v2004Template {
    private static readonly MAGIC;
    vendorId: number;
    subformat: number;
    sensorCertified: boolean;
    sensorId: number;
    width: number;
    height: number;
    resolutionX: number;
    resolutionY: number;
    fingerprints: Ansi378v2004Fingerprint[];
    constructor();
    static accepts(template: Buffer): boolean;
    static decode(template: Buffer, handler: ExceptionHandler): Ansi378v2004Template;
    private static skipLength;
    toByteArray(): Buffer;
    private measure;
    private validate;
}
//# sourceMappingURL=Ansi378v2004Template.d.ts.map