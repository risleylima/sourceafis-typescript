import { FingerprintTransparency } from './FingerprintTransparency';
export declare class TransparencyZip extends FingerprintTransparency {
    private archive;
    private output;
    private offset;
    constructor(outputPath: string);
    accepts(_key: string): boolean;
    take(key: string, mime: string, data: Buffer): void;
    close(): void;
}
//# sourceMappingURL=TransparencyZip.d.ts.map