import { Ansi378v2009Position } from './Ansi378v2009Position';
import { Ansi378v2009ScanType } from './Ansi378v2009ScanType';
import { Ansi378v2009Minutia } from './Ansi378v2009Minutia';
import { Ansi378v2009Extension } from './Ansi378v2009Extension';
import { Ansi378v2009CountExtension } from './Ansi378v2009CountExtension';
import { Ansi378v2009CoreDeltaExtension } from './Ansi378v2009CoreDeltaExtension';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Ansi378v2009Fingerprint {
    position: Ansi378v2009Position;
    view: number;
    scanType: Ansi378v2009ScanType;
    quality: number;
    qualityVendorId: number;
    qualityAlgorithmId: number;
    width: number;
    height: number;
    resolutionX: number;
    resolutionY: number;
    minutiae: Ansi378v2009Minutia[];
    counts: Ansi378v2009CountExtension | null;
    coredelta: Ansi378v2009CoreDeltaExtension | null;
    extensions: Ansi378v2009Extension[];
    constructor();
    static read(data: Buffer, offset: number, handler: ExceptionHandler): {
        fingerprint: Ansi378v2009Fingerprint;
        newOffset: number;
    };
    write(): Buffer;
    measure(): number;
    validate(): void;
    private extensionBytes;
}
//# sourceMappingURL=Ansi378v2009Fingerprint.d.ts.map