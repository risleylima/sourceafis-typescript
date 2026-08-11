import { Iso19794p2v2011Core } from './Iso19794p2v2011Core';
import { Iso19794p2v2011Delta } from './Iso19794p2v2011Delta';
import { Iso19794p2v2011Extension } from './Iso19794p2v2011Extension';
export declare class Iso19794p2v2011CoreDeltaExtension {
    static readonly IDENTIFIER = 2;
    cores: Iso19794p2v2011Core[];
    deltas: Iso19794p2v2011Delta[];
    constructor();
    static fromExtension(extensionData: Buffer): Iso19794p2v2011CoreDeltaExtension;
    toExtension(): Iso19794p2v2011Extension;
    toByteArray(): Buffer;
    measure(): number;
    validate(width: number, height: number): void;
}
//# sourceMappingURL=Iso19794p2v2011CoreDeltaExtension.d.ts.map