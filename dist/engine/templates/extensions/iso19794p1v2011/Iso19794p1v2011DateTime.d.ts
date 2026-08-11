export declare class Iso19794p1v2011DateTime {
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
    second: number;
    millisecond: number;
    constructor();
    static read(data: Buffer, offset: number): {
        datetime: Iso19794p1v2011DateTime;
        newOffset: number;
    };
    write(): Buffer;
    validate(): void;
    private validate8;
    private validate16;
}
//# sourceMappingURL=Iso19794p1v2011DateTime.d.ts.map