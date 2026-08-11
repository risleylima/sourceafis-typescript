import { Ansi378v2009Am1CountType } from './Ansi378v2009Am1CountType';
import { Ansi378v2009Am1CountEdge } from './Ansi378v2009Am1CountEdge';
import { Ansi378v2009Am1Extension } from './Ansi378v2009Am1Extension';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Ansi378v2009Am1CountExtension {
    static readonly IDENTIFIER = 1;
    type: Ansi378v2009Am1CountType;
    edges: Ansi378v2009Am1CountEdge[];
    constructor();
    static fromExtension(extensionData: Buffer, handler: ExceptionHandler): Ansi378v2009Am1CountExtension;
    toExtension(): Ansi378v2009Am1Extension;
    toByteArray(): Buffer;
    measure(): number;
    validate(minutiaCount: number): void;
}
//# sourceMappingURL=Ansi378v2009Am1CountExtension.d.ts.map