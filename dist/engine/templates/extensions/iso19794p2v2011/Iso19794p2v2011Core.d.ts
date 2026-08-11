export declare class Iso19794p2v2011Core {
    positionX: number;
    positionY: number;
    angle: number | null;
    constructor();
    static read(data: Buffer, offset: number): {
        core: Iso19794p2v2011Core;
        newOffset: number;
    };
    write(): Buffer;
    measure(): number;
    validate(width: number, height: number): void;
}
//# sourceMappingURL=Iso19794p2v2011Core.d.ts.map