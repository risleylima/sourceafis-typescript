import { Iso19794p2v2005Fingerprint } from './Iso19794p2v2005Fingerprint';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Iso19794p2v2005Template {
    private static readonly MAGIC;
    sensorCertified: boolean;
    sensorId: number;
    width: number;
    height: number;
    resolutionX: number;
    resolutionY: number;
    fingerprints: Iso19794p2v2005Fingerprint[];
    constructor();
    static accepts(template: Buffer): boolean;
    static decode(template: Buffer, handler: ExceptionHandler): Iso19794p2v2005Template;
    toByteArray(): Buffer;
    private measure;
    private validate;
}
//# sourceMappingURL=Iso19794p2v2005Template.d.ts.map