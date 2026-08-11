import { Ansi378v2009MinutiaType } from './Ansi378v2009MinutiaType';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Ansi378v2009Minutia {
    type: Ansi378v2009MinutiaType;
    positionX: number;
    positionY: number;
    angle: number;
    quality: number;
    constructor();
    static read(data: Buffer, offset: number, _handler: ExceptionHandler): {
        minutia: Ansi378v2009Minutia;
        newOffset: number;
    };
    write(): Buffer;
    validate(width: number, height: number): void;
}
//# sourceMappingURL=Ansi378v2009Minutia.d.ts.map