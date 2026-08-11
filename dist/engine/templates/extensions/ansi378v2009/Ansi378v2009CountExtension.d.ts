import { Ansi378v2009CountType } from './Ansi378v2009CountType';
import { Ansi378v2009CountEdge } from './Ansi378v2009CountEdge';
import { Ansi378v2009Extension } from './Ansi378v2009Extension';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Ansi378v2009CountExtension {
    static readonly IDENTIFIER = 1;
    type: Ansi378v2009CountType;
    edges: Ansi378v2009CountEdge[];
    constructor();
    static fromExtension(extensionData: Buffer, handler: ExceptionHandler): Ansi378v2009CountExtension;
    toExtension(): Ansi378v2009Extension;
    toByteArray(): Buffer;
    measure(): number;
    validate(minutiaCount: number): void;
}
//# sourceMappingURL=Ansi378v2009CountExtension.d.ts.map