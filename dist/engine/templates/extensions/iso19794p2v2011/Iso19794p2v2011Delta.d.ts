export declare class Iso19794p2v2011Delta {
    positionX: number;
    positionY: number;
    angles: number[] | null;
    constructor();
    static read(data: Buffer, offset: number): {
        delta: Iso19794p2v2011Delta;
        newOffset: number;
    };
    write(): Buffer;
    measure(): number;
    validate(width: number, height: number): void;
}
//# sourceMappingURL=Iso19794p2v2011Delta.d.ts.map