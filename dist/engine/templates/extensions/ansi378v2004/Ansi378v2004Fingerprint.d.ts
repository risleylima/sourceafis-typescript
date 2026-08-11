import { Ansi378v2004Position } from './Ansi378v2004Position';
import { Ansi378v2004ScanType } from './Ansi378v2004ScanType';
import { Ansi378v2004Minutia } from './Ansi378v2004Minutia';
import { Ansi378v2004Extension } from './Ansi378v2004Extension';
import { Ansi378v2004CountExtension } from './Ansi378v2004CountExtension';
import { Ansi378v2004CoreDeltaExtension } from './Ansi378v2004CoreDeltaExtension';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Ansi378v2004Fingerprint {
    position: Ansi378v2004Position;
    view: number;
    scanType: Ansi378v2004ScanType;
    quality: number;
    minutiae: Ansi378v2004Minutia[];
    counts: Ansi378v2004CountExtension | null;
    coredelta: Ansi378v2004CoreDeltaExtension | null;
    extensions: Ansi378v2004Extension[];
    constructor();
    static read(data: Buffer, offset: number, handler: ExceptionHandler): {
        fingerprint: Ansi378v2004Fingerprint;
        newOffset: number;
    };
    write(): Buffer;
    measure(): number;
    validate(width: number, height: number): void;
    private extensionBytes;
}
//# sourceMappingURL=Ansi378v2004Fingerprint.d.ts.map