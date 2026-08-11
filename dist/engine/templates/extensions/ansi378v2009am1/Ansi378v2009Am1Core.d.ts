export declare class Ansi378v2009Am1Core {
    positionX: number;
    positionY: number;
    angle: number | null;
    constructor();
    static read(data: Buffer, offset: number, hasAngle: boolean): {
        core: Ansi378v2009Am1Core;
        newOffset: number;
    };
    write(): Buffer;
    validate(width: number, height: number): void;
}
//# sourceMappingURL=Ansi378v2009Am1Core.d.ts.map