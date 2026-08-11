import { Iso19794p2v2005MinutiaType } from './Iso19794p2v2005MinutiaType';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Iso19794p2v2005Minutia {
    type: Iso19794p2v2005MinutiaType;
    positionX: number;
    positionY: number;
    angle: number;
    quality: number;
    constructor();
    static read(data: Buffer, offset: number, _handler: ExceptionHandler): {
        minutia: Iso19794p2v2005Minutia;
        newOffset: number;
    };
    write(): Buffer;
    validate(width: number, height: number): void;
}
//# sourceMappingURL=Iso19794p2v2005Minutia.d.ts.map