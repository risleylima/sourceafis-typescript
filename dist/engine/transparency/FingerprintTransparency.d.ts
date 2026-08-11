export declare abstract class FingerprintTransparency {
    abstract accepts(key: string): boolean;
    abstract take(key: string, mime: string, data: Buffer): void;
    abstract close(): void;
}
//# sourceMappingURL=FingerprintTransparency.d.ts.map