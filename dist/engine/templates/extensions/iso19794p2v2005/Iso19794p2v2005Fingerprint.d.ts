import { Iso19794p2v2005Position } from './Iso19794p2v2005Position';
import { Iso19794p2v2005ScanType } from './Iso19794p2v2005ScanType';
import { Iso19794p2v2005Minutia } from './Iso19794p2v2005Minutia';
import { Iso19794p2v2005Extension } from './Iso19794p2v2005Extension';
import { Iso19794p2v2005CountExtension } from './Iso19794p2v2005CountExtension';
import { Iso19794p2v2005CoreDeltaExtension } from './Iso19794p2v2005CoreDeltaExtension';
import { Iso19794p2v2005ZonalExtension } from './Iso19794p2v2005ZonalExtension';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Iso19794p2v2005Fingerprint {
    position: Iso19794p2v2005Position;
    view: number;
    scanType: Iso19794p2v2005ScanType;
    quality: number;
    minutiae: Iso19794p2v2005Minutia[];
    counts: Iso19794p2v2005CountExtension | null;
    coredelta: Iso19794p2v2005CoreDeltaExtension | null;
    zones: Iso19794p2v2005ZonalExtension | null;
    extensions: Iso19794p2v2005Extension[];
    constructor();
    static read(data: Buffer, offset: number, width: number, height: number, handler: ExceptionHandler): {
        fingerprint: Iso19794p2v2005Fingerprint;
        newOffset: number;
    };
    write(): Buffer;
    measure(): number;
    validate(width: number, height: number): void;
    private extensionBytes;
}
//# sourceMappingURL=Iso19794p2v2005Fingerprint.d.ts.map