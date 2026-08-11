import { Iso19794p2v2005CountType } from './Iso19794p2v2005CountType';
import { Iso19794p2v2005CountEdge } from './Iso19794p2v2005CountEdge';
import { Iso19794p2v2005Extension } from './Iso19794p2v2005Extension';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Iso19794p2v2005CountExtension {
    static readonly IDENTIFIER = 1;
    type: Iso19794p2v2005CountType;
    edges: Iso19794p2v2005CountEdge[];
    constructor();
    static fromExtension(extensionData: Buffer, handler: ExceptionHandler): Iso19794p2v2005CountExtension;
    toExtension(): Iso19794p2v2005Extension;
    toByteArray(): Buffer;
    measure(): number;
    validate(minutiaCount: number): void;
}
//# sourceMappingURL=Iso19794p2v2005CountExtension.d.ts.map