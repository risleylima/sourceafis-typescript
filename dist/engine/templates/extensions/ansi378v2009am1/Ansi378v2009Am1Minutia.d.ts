import { Ansi378v2009Am1MinutiaType } from './Ansi378v2009Am1MinutiaType';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Ansi378v2009Am1Minutia {
    type: Ansi378v2009Am1MinutiaType;
    positionX: number;
    positionY: number;
    angle: number;
    quality: number;
    constructor();
    static read(data: Buffer, offset: number, _handler: ExceptionHandler): {
        minutia: Ansi378v2009Am1Minutia;
        newOffset: number;
    };
    write(): Buffer;
    validate(width: number, height: number): void;
}
//# sourceMappingURL=Ansi378v2009Am1Minutia.d.ts.map