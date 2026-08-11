export declare class Iso19794p2v2005Delta {
    positionX: number;
    positionY: number;
    angles: number[] | null;
    constructor();
    static read(data: Buffer, offset: number): {
        delta: Iso19794p2v2005Delta;
        newOffset: number;
    };
    write(): Buffer;
    measure(): number;
    validate(width: number, height: number): void;
}
//# sourceMappingURL=Iso19794p2v2005Delta.d.ts.map