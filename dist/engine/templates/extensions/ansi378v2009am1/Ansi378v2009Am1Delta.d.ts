export declare class Ansi378v2009Am1Delta {
    positionX: number;
    positionY: number;
    angles: number[] | null;
    constructor();
    static read(data: Buffer, offset: number, hasAngles: boolean): {
        delta: Ansi378v2009Am1Delta;
        newOffset: number;
    };
    write(): Buffer;
    validate(width: number, height: number): void;
}
//# sourceMappingURL=Ansi378v2009Am1Delta.d.ts.map