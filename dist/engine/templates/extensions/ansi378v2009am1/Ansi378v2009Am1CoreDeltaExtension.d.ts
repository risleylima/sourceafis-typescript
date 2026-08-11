import { Ansi378v2009Am1Core } from './Ansi378v2009Am1Core';
import { Ansi378v2009Am1Delta } from './Ansi378v2009Am1Delta';
import { Ansi378v2009Am1Extension } from './Ansi378v2009Am1Extension';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Ansi378v2009Am1CoreDeltaExtension {
    static readonly IDENTIFIER = 2;
    cores: Ansi378v2009Am1Core[];
    deltas: Ansi378v2009Am1Delta[];
    constructor();
    static fromExtension(extensionData: Buffer, handler: ExceptionHandler): Ansi378v2009Am1CoreDeltaExtension;
    toExtension(): Ansi378v2009Am1Extension;
    toByteArray(): Buffer;
    measure(): number;
    validate(width: number, height: number): void;
    private hasCoreAngles;
    private hasDeltaAngles;
}
//# sourceMappingURL=Ansi378v2009Am1CoreDeltaExtension.d.ts.map