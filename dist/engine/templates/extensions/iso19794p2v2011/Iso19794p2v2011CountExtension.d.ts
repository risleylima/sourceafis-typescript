import { Iso19794p2v2011CountType } from './Iso19794p2v2011CountType';
import { Iso19794p2v2011CountEdge } from './Iso19794p2v2011CountEdge';
import { Iso19794p2v2011Extension } from './Iso19794p2v2011Extension';
export declare class Iso19794p2v2011CountExtension {
    static readonly IDENTIFIER = 1;
    type: Iso19794p2v2011CountType;
    edges: Iso19794p2v2011CountEdge[];
    constructor();
    static fromExtension(extensionData: Buffer): Iso19794p2v2011CountExtension;
    toExtension(): Iso19794p2v2011Extension;
    toByteArray(): Buffer;
    measure(): number;
    validate(minutiaCount: number): void;
}
//# sourceMappingURL=Iso19794p2v2011CountExtension.d.ts.map