export declare class Iso19794p1v2011Certificate {
    authority: number;
    scheme: number;
    constructor();
    static read(data: Buffer, offset: number): {
        certificate: Iso19794p1v2011Certificate;
        newOffset: number;
    };
    write(): Buffer;
    validate(): void;
}
//# sourceMappingURL=Iso19794p1v2011Certificate.d.ts.map