import { Ansi378v2009Core } from './Ansi378v2009Core';
import { Ansi378v2009Delta } from './Ansi378v2009Delta';
import { Ansi378v2009Extension } from './Ansi378v2009Extension';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Ansi378v2009CoreDeltaExtension {
    static readonly IDENTIFIER = 2;
    cores: Ansi378v2009Core[];
    deltas: Ansi378v2009Delta[];
    constructor();
    static fromExtension(extensionData: Buffer, handler: ExceptionHandler): Ansi378v2009CoreDeltaExtension;
    toExtension(): Ansi378v2009Extension;
    toByteArray(): Buffer;
    measure(): number;
    validate(width: number, height: number): void;
    private hasCoreAngles;
    private hasDeltaAngles;
}
//# sourceMappingURL=Ansi378v2009CoreDeltaExtension.d.ts.map