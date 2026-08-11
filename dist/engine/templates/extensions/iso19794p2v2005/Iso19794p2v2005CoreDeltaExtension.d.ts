import { Iso19794p2v2005Core } from './Iso19794p2v2005Core';
import { Iso19794p2v2005Delta } from './Iso19794p2v2005Delta';
import { Iso19794p2v2005Extension } from './Iso19794p2v2005Extension';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Iso19794p2v2005CoreDeltaExtension {
    static readonly IDENTIFIER = 2;
    cores: Iso19794p2v2005Core[];
    deltas: Iso19794p2v2005Delta[];
    constructor();
    static fromExtension(extensionData: Buffer, handler: ExceptionHandler): Iso19794p2v2005CoreDeltaExtension;
    toExtension(): Iso19794p2v2005Extension;
    toByteArray(): Buffer;
    measure(): number;
    validate(width: number, height: number): void;
}
//# sourceMappingURL=Iso19794p2v2005CoreDeltaExtension.d.ts.map