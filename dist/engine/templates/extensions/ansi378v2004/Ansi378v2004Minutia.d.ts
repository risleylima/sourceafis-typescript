import { Ansi378v2004MinutiaType } from './Ansi378v2004MinutiaType';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Ansi378v2004Minutia {
    type: Ansi378v2004MinutiaType;
    positionX: number;
    positionY: number;
    angle: number;
    quality: number;
    constructor();
    static read(data: Buffer, offset: number, _handler: ExceptionHandler): {
        minutia: Ansi378v2004Minutia;
        newOffset: number;
    };
    write(): Buffer;
    validate(width: number, height: number): void;
}
//# sourceMappingURL=Ansi378v2004Minutia.d.ts.map