export declare class Iso19794p1v2011Quality {
    quality: number;
    vendor: number;
    algorithm: number;
    constructor();
    static read(data: Buffer, offset: number): {
        quality: Iso19794p1v2011Quality;
        newOffset: number;
    };
    write(): Buffer;
    validate(): void;
}
//# sourceMappingURL=Iso19794p1v2011Quality.d.ts.map