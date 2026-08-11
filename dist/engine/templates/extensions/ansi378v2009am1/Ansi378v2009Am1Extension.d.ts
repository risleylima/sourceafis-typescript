export declare class Ansi378v2009Am1Extension {
    type: number;
    data: Buffer;
    constructor();
    static read(data: Buffer, offset: number): {
        extension: Ansi378v2009Am1Extension;
        newOffset: number;
    };
    write(): Buffer;
    measure(): number;
    validate(): void;
}
//# sourceMappingURL=Ansi378v2009Am1Extension.d.ts.map