"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p1v2011DateTime = void 0;
class Iso19794p1v2011DateTime {
    constructor() {
        this.year = 0xffff;
        this.month = 0xff;
        this.day = 0xff;
        this.hour = 0xff;
        this.minute = 0xff;
        this.second = 0xff;
        this.millisecond = 0xffff;
    }
    static read(data, offset) {
        const datetime = new Iso19794p1v2011DateTime();
        datetime.year = data.readUInt16BE(offset);
        offset += 2;
        datetime.month = data.readUInt8(offset);
        offset += 1;
        datetime.day = data.readUInt8(offset);
        offset += 1;
        datetime.hour = data.readUInt8(offset);
        offset += 1;
        datetime.minute = data.readUInt8(offset);
        offset += 1;
        datetime.second = data.readUInt8(offset);
        offset += 1;
        datetime.millisecond = data.readUInt16BE(offset);
        offset += 2;
        return { datetime, newOffset: offset };
    }
    write() {
        const buffer = Buffer.alloc(9);
        buffer.writeUInt16BE(this.year, 0);
        buffer.writeUInt8(this.month, 2);
        buffer.writeUInt8(this.day, 3);
        buffer.writeUInt8(this.hour, 4);
        buffer.writeUInt8(this.minute, 5);
        buffer.writeUInt8(this.second, 6);
        buffer.writeUInt16BE(this.millisecond, 7);
        return buffer;
    }
    validate() {
        this.validate16(this.year, 1, 0xfffe, 'Year must be in range 1 through 0xfffe if present or special value 0xffff if omitted.');
        this.validate8(this.month, 1, 12, 'Month must be in range 1 through 12 if present or special value 0xff if omitted.');
        this.validate8(this.day, 1, 31, 'Day of month must be in range 1 through 31 if present or special value 0xff if omitted.');
        this.validate8(this.hour, 0, 23, 'Hour must be in range 0 through 23 if present or special value 0xff if omitted.');
        this.validate8(this.minute, 0, 59, 'Minute must be in range 0 through 59 if present or special value 0xff if omitted.');
        this.validate8(this.second, 0, 59, 'Second must be in range 0 through 59 if present or special value 0xff if omitted.');
        this.validate16(this.millisecond, 0, 999, 'Millisecond must be in range 0 through 999 if present or special value 0xffff if omitted.');
        let defaulted = this.year === 0xffff;
        if (defaulted && this.month !== 0xff) {
            throw new Error('If year is not specified, month must not be specified either.');
        }
        defaulted = defaulted || this.month === 0xff;
        if (defaulted && this.day !== 0xff) {
            throw new Error('If month is not specified, day of month must not be specified either.');
        }
        defaulted = defaulted || this.day === 0xff;
        if (defaulted && this.hour !== 0xff) {
            throw new Error('If date is not specified, hour must not be specified either.');
        }
        defaulted = defaulted || this.hour === 0xff;
        if (defaulted && this.minute !== 0xff) {
            throw new Error('If hour is not specified, minute must not be specified either.');
        }
        defaulted = defaulted || this.minute === 0xff;
        if (defaulted && this.second !== 0xff) {
            throw new Error('If minute is not specified, second must not be specified either.');
        }
        defaulted = defaulted || this.second === 0xff;
        if (defaulted && this.millisecond !== 0xffff) {
            throw new Error('If second is not specified, millisecond must not be specified either.');
        }
    }
    validate8(component, min, max, message) {
        if (!((component >= min && component <= max) || component === 0xff)) {
            throw new Error(message);
        }
    }
    validate16(component, min, max, message) {
        if (!((component >= min && component <= max) || component === 0xffff)) {
            throw new Error(message);
        }
    }
}
exports.Iso19794p1v2011DateTime = Iso19794p1v2011DateTime;
//# sourceMappingURL=Iso19794p1v2011DateTime.js.map