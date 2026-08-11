export declare class Iso19794p2v2005Extension {
    type: number;
    data: Buffer;
    constructor();
    static read(data: Buffer, offset: number): {
        extension: Iso19794p2v2005Extension;
        newOffset: number;
    };
    write(): Buffer;
    measure(): number;
    validate(): void;
}
//# sourceMappingURL=Iso19794p2v2005Extension.d.ts.map