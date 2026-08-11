export declare class Ansi378v2009Extension {
    type: number;
    data: Buffer;
    constructor();
    static read(data: Buffer, offset: number): {
        extension: Ansi378v2009Extension;
        newOffset: number;
    };
    write(): Buffer;
    measure(): number;
    validate(): void;
}
//# sourceMappingURL=Ansi378v2009Extension.d.ts.map