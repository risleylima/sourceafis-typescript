// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js
// IDÊNTICO ao fingerprintio-java/iso19794p1v2011/Iso19794p1v2011DateTime.java

/**
 * Capture date and time (DATETIME).
 * 
 * @see https://templates.machinezoo.com/iso-19794-1-2011#datetime
 */
export class Iso19794p1v2011DateTime {
  /**
   * Year (YEAR).
   * Defaults to 0xffff (not provided).
   */
  year: number = 0xffff;
  
  /**
   * Month (MONTH).
   * Defaults to 0xff (not provided).
   */
  month: number = 0xff;
  
  /**
   * Day of month (DAY).
   * Defaults to 0xff (not provided).
   */
  day: number = 0xff;
  
  /**
   * Hour (HOUR).
   * Defaults to 0xff (not provided).
   */
  hour: number = 0xff;
  
  /**
   * Minute (MINUTE).
   * Defaults to 0xff (not provided).
   */
  minute: number = 0xff;
  
  /**
   * Second (SECOND).
   * Defaults to 0xff (not provided).
   */
  second: number = 0xff;
  
  /**
   * Millisecond (MILLISECOND).
   * Defaults to 0xffff (not provided).
   */
  millisecond: number = 0xffff;
  
  constructor() {}
  
  static read(data: Buffer, offset: number): { datetime: Iso19794p1v2011DateTime; newOffset: number } {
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
  
  write(): Buffer {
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
  
  validate(): void {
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
  
  private validate8(component: number, min: number, max: number, message: string): void {
    if (!((component >= min && component <= max) || component === 0xff)) {
      throw new Error(message);
    }
  }
  
  private validate16(component: number, min: number, max: number, message: string): void {
    if (!((component >= min && component <= max) || component === 0xffff)) {
      throw new Error(message);
    }
  }
}
