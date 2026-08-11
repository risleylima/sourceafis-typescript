export declare class Ansi378v2004CountEdge {
    from: number;
    to: number;
    count: number;
    constructor();
    static read(data: Buffer, offset: number): {
        edge: Ansi378v2004CountEdge;
        newOffset: number;
    };
    write(): Buffer;
    validate(minutiaCount: number): void;
}
//# sourceMappingURL=Ansi378v2004CountEdge.d.ts.map