export declare class Ansi378v2004Extension {
    type: number;
    data: Buffer;
    constructor();
    static read(data: Buffer, offset: number): {
        extension: Ansi378v2004Extension;
        newOffset: number;
    };
    write(): Buffer;
    measure(): number;
    validate(): void;
}
//# sourceMappingURL=Ansi378v2004Extension.d.ts.map