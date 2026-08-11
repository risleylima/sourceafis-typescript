export declare abstract class FingerprintTransparency {
    accepts(_key: string): boolean;
    take(_key: string, _mime: string, _data: Buffer): void;
    protected capture(_key: string, _data: Map<string, () => Buffer>): void;
    close(): void;
    static zip(_outputPath: string): FingerprintTransparency;
}
//# sourceMappingURL=FingerprintTransparency.d.ts.map