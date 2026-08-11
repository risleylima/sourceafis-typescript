export declare class Ansi378v2009Am1CountEdge {
    from: number;
    to: number;
    count: number;
    constructor();
    static read(data: Buffer, offset: number): {
        edge: Ansi378v2009Am1CountEdge;
        newOffset: number;
    };
    write(): Buffer;
    validate(minutiaCount: number): void;
}
//# sourceMappingURL=Ansi378v2009Am1CountEdge.d.ts.map