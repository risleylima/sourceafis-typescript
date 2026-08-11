import { Ansi378v2004Core } from './Ansi378v2004Core';
import { Ansi378v2004Delta } from './Ansi378v2004Delta';
import { Ansi378v2004Extension } from './Ansi378v2004Extension';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Ansi378v2004CoreDeltaExtension {
    static readonly IDENTIFIER = 2;
    cores: Ansi378v2004Core[];
    deltas: Ansi378v2004Delta[];
    constructor();
    static fromExtension(extensionData: Buffer, handler: ExceptionHandler): Ansi378v2004CoreDeltaExtension;
    toExtension(): Ansi378v2004Extension;
    toByteArray(): Buffer;
    measure(): number;
    validate(width: number, height: number): void;
    private hasCoreAngles;
    private hasDeltaAngles;
}
//# sourceMappingURL=Ansi378v2004CoreDeltaExtension.d.ts.map