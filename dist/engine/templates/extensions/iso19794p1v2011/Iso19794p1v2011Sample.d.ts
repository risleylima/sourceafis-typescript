import { Iso19794p1v2011DateTime } from './Iso19794p1v2011DateTime';
import { Iso19794p1v2011Quality } from './Iso19794p1v2011Quality';
import { Iso19794p1v2011Certificate } from './Iso19794p1v2011Certificate';
import { Iso19794p1v2011Format } from './Iso19794p1v2011Format';
import { ExceptionHandler } from '../../TemplateCodec';
export declare class Iso19794p1v2011Sample {
    datetime: Iso19794p1v2011DateTime;
    sensorType: number;
    sensorVendor: number;
    sensorId: number;
    qrecords: Iso19794p1v2011Quality[];
    certificates: Iso19794p1v2011Certificate[];
    data: Buffer;
    constructor();
    static read(template: Buffer, offset: number, handler: ExceptionHandler, format: Iso19794p1v2011Format, hasCertificates: boolean): {
        sample: Iso19794p1v2011Sample;
        newOffset: number;
    };
    write(format: Iso19794p1v2011Format): Buffer;
    measure(format: Iso19794p1v2011Format): number;
    validate(format: Iso19794p1v2011Format): void;
}
//# sourceMappingURL=Iso19794p1v2011Sample.d.ts.map