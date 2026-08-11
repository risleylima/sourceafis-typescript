export declare class Iso19794p2v2011Extension {
    type: number;
    data: Buffer;
    constructor();
    static read(data: Buffer, offset: number): {
        extension: Iso19794p2v2011Extension;
        newOffset: number;
    };
    write(): Buffer;
    measure(): number;
    validate(): void;
}
//# sourceMappingURL=Iso19794p2v2011Extension.d.ts.map