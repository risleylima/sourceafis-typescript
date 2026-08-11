import { Ansi378v2009Am1Position } from './Ansi378v2009Am1Position';
import { Ansi378v2009Am1ScanType } from './Ansi378v2009Am1ScanType';
import { Ansi378v2009Am1Minutia } from './Ansi378v2009Am1Minutia';
import { Ansi378v2009Am1Extension } from './Ansi378v2009Am1Extension';
import { Ansi378v2009Am1CountExtension } from './Ansi378v2009Am1CountExtension';
import { Ansi378v2009Am1CoreDeltaExtension } from './Ansi378v2009Am1CoreDeltaExtension';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Ansi378v2009Am1Fingerprint {
    position: Ansi378v2009Am1Position;
    view: number;
    scanType: Ansi378v2009Am1ScanType;
    quality: number;
    qualityVendorId: number;
    qualityAlgorithmId: number;
    width: number;
    height: number;
    resolutionX: number;
    resolutionY: number;
    minutiae: Ansi378v2009Am1Minutia[];
    counts: Ansi378v2009Am1CountExtension | null;
    coredelta: Ansi378v2009Am1CoreDeltaExtension | null;
    extensions: Ansi378v2009Am1Extension[];
    constructor();
    static read(data: Buffer, offset: number, handler: ExceptionHandler): {
        fingerprint: Ansi378v2009Am1Fingerprint;
        newOffset: number;
    };
    write(): Buffer;
    measure(): number;
    validate(): void;
    private extensionBytes;
}
//# sourceMappingURL=Ansi378v2009Am1Fingerprint.d.ts.map