export declare class Ansi378v2009Delta {
    positionX: number;
    positionY: number;
    angles: number[] | null;
    constructor();
    static read(data: Buffer, offset: number, hasAngles: boolean): {
        delta: Ansi378v2009Delta;
        newOffset: number;
    };
    write(): Buffer;
    validate(width: number, height: number): void;
}
//# sourceMappingURL=Ansi378v2009Delta.d.ts.map