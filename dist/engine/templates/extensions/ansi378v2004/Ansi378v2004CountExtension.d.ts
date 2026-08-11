import { Ansi378v2004CountType } from './Ansi378v2004CountType';
import { Ansi378v2004CountEdge } from './Ansi378v2004CountEdge';
import { Ansi378v2004Extension } from './Ansi378v2004Extension';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Ansi378v2004CountExtension {
    static readonly IDENTIFIER = 1;
    type: Ansi378v2004CountType;
    edges: Ansi378v2004CountEdge[];
    constructor();
    static fromExtension(extensionData: Buffer, handler: ExceptionHandler): Ansi378v2004CountExtension;
    toExtension(): Ansi378v2004Extension;
    toByteArray(): Buffer;
    measure(): number;
    validate(minutiaCount: number): void;
}
//# sourceMappingURL=Ansi378v2004CountExtension.d.ts.map