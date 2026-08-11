import { Iso19794p2v2011Extension } from './Iso19794p2v2011Extension';
export declare class Iso19794p2v2011ZonalExtension {
    static readonly IDENTIFIER = 3;
    zoneWidth: number;
    zoneHeight: number;
    bits: number;
    quality: number[];
    constructor();
    static fromExtension(extensionData: Buffer, imageWidth: number, imageHeight: number): Iso19794p2v2011ZonalExtension;
    toExtension(): Iso19794p2v2011Extension;
    toByteArray(): Buffer;
    measure(): number;
    validate(imageWidth: number, imageHeight: number): void;
}
//# sourceMappingURL=Iso19794p2v2011ZonalExtension.d.ts.map