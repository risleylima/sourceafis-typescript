// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js
// IDÊNTICO ao fingerprintio-java/iso19794p1v2011/Iso19794p1v2011Quality.java

import { IbiaOrganizations } from '../../common';

/**
 * Quality record (QRECORD).
 * 
 * @see https://templates.machinezoo.com/iso-19794-1-2011#qrecord
 */
export class Iso19794p1v2011Quality {
  /**
   * Sample quality (QUALITY).
   * Defaults to 255 (failure to measure quality).
   */
  quality: number = 255;
  
  /**
   * Quality algorithm vendor (QVENDOR).
   * Defaults to IbiaOrganizations.UNKNOWN.
   */
  vendor: number = IbiaOrganizations.UNKNOWN;
  
  /**
   * Quality algorithm (QALGO).
   */
  algorithm: number = 0;
  
  constructor() {}
  
  static read(data: Buffer, offset: number): { quality: Iso19794p1v2011Quality; newOffset: number } {
    const quality = new Iso19794p1v2011Quality();
    
    quality.quality = data.readUInt8(offset);
    offset += 1;
    
    quality.vendor = data.readUInt16BE(offset);
    offset += 2;
    
    quality.algorithm = data.readUInt16BE(offset);
    offset += 2;
    
    return { quality, newOffset: offset };
  }
  
  write(): Buffer {
    const buffer = Buffer.alloc(5);
    
    buffer.writeUInt8(this.quality, 0);
    buffer.writeUInt16BE(this.vendor, 1);
    buffer.writeUInt16BE(this.algorithm, 3);
    
    return buffer;
  }
  
  validate(): void {
    if (!((this.quality >= 0 && this.quality <= 100) || this.quality === 255)) {
      throw new Error('Sample quality must be in range 0 through 100 or special value 255.');
    }
    if (this.vendor < 0 || this.vendor > 0xFFFF) {
      throw new Error('Quality algorithm vendor must be a 16-bit unsigned number.');
    }
    if (this.algorithm < 0 || this.algorithm > 0xFFFF) {
      throw new Error('Quality algorithm must be a 16-bit unsigned number.');
    }
  }
}
