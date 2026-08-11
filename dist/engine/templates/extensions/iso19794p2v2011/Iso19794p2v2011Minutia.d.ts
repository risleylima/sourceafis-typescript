import { Iso19794p2v2011MinutiaType } from './Iso19794p2v2011MinutiaType';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Iso19794p2v2011Minutia {
    type: Iso19794p2v2011MinutiaType;
    positionX: number;
    positionY: number;
    angle: number;
    quality: number;
    constructor();
    static read(data: Buffer, offset: number, _handler: ExceptionHandler): {
        minutia: Iso19794p2v2011Minutia;
        newOffset: number;
    };
    write(): Buffer;
    validate(width: number, height: number): void;
}
//# sourceMappingURL=Iso19794p2v2011Minutia.d.ts.map