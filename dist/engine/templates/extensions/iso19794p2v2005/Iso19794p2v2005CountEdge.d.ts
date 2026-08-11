export declare class Iso19794p2v2005CountEdge {
    from: number;
    to: number;
    count: number;
    constructor();
    static read(data: Buffer, offset: number): {
        edge: Iso19794p2v2005CountEdge;
        newOffset: number;
    };
    write(): Buffer;
    validate(minutiaCount: number): void;
}
//# sourceMappingURL=Iso19794p2v2005CountEdge.d.ts.map