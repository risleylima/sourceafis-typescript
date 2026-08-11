import { Iso19794p2v2005Extension } from './Iso19794p2v2005Extension';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Iso19794p2v2005ZonalExtension {
    static readonly IDENTIFIER = 3;
    zoneWidth: number;
    zoneHeight: number;
    bits: number;
    quality: number[];
    constructor();
    static fromExtension(extensionData: Buffer, imageWidth: number, imageHeight: number, handler: ExceptionHandler): Iso19794p2v2005ZonalExtension;
    toExtension(): Iso19794p2v2005Extension;
    toByteArray(): Buffer;
    measure(): number;
    validate(imageWidth: number, imageHeight: number): void;
}
//# sourceMappingURL=Iso19794p2v2005ZonalExtension.d.ts.map