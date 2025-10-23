// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js
// IDÊNTICO ao fingerprintio-java/iso19794p1v2011/Iso19794p1v2011Template.java

import { Iso19794p1v2011Modality, Iso19794p1v2011ModalityMagic } from './Iso19794p1v2011Modality';
import { Iso19794p1v2011Sample } from './Iso19794p1v2011Sample';
import { Iso19794p1v2011Format } from './Iso19794p1v2011Format';
import { ExceptionHandler } from '../../TemplateCodec';

/**
 * ISO/IEC 19794-1:2011 base template.
 * 
 * @see https://templates.machinezoo.com/iso-19794-1-2011
 */
export class Iso19794p1v2011Template {
  /**
   * Checks whether provided template is an instance of ISO/IEC 19794-1:2011 base template.
   * This method does not do any template validation or conformance checking.
   * It just differentiates ISO/IEC 19794-1:2011 from other template formats
   * as quickly as possible, mostly by looking at template header.
   */
  static accepts(template: Buffer): boolean {
    if (template.length < 15) {
      return false;
    }
    
    try {
      let offset = 0;
      
      // Check MAGIC (3 uppercase letters + null)
      for (let i = 0; i < 3; i++) {
        const magicByte = template.readUInt8(offset++);
        if (magicByte < 'A'.charCodeAt(0) || magicByte > 'Z'.charCodeAt(0)) {
          return false;
        }
      }
      if (template.readUInt8(offset++) !== 0) {
        return false;
      }
      
      // Check VERSION (3 digits + null)
      for (let i = 0; i < 3; i++) {
        const versionByte = template.readUInt8(offset++);
        if (versionByte < '0'.charCodeAt(0) || versionByte > '9'.charCodeAt(0)) {
          return false;
        }
      }
      if (template.readUInt8(offset++) !== 0) {
        return false;
      }
      
      return true;
    } catch (ex) {
      return false;
    }
  }
  
  /**
   * File signature / magic number (MAGIC).
   */
  modality: Iso19794p1v2011Modality | null = null;
  
  /**
   * Format version / major (VERSION).
   * Major version number is stored in the first two bytes of the VERSION field.
   * Defaults to 3.
   */
  versionMajor: number = 3;
  
  /**
   * Format version / minor (VERSION).
   * Minor version number is stored in the third byte of the VERSION field.
   * Defaults to 0.
   */
  versionMinor: number = 0;
  
  /**
   * Format-specific template header fields.
   */
  extra: Buffer | null = null;
  
  /**
   * List of biometric samples (SAMPLE).
   */
  samples: Iso19794p1v2011Sample[] = [];
  
  constructor() {}
  
  /**
   * Parses and optionally validates ISO/IEC 19794-1:2011 template.
   */
  static decode(template: Buffer, handler: ExceptionHandler, format: Iso19794p1v2011Format): Iso19794p1v2011Template {
    if (!Iso19794p1v2011Template.accepts(template)) {
      throw new Error('This is not an ISO/IEC 19794-1:2011 biometric record.');
    }
    
    const t = new Iso19794p1v2011Template();
    let offset = 0;
    
    // MAGIC (4 bytes)
    const magic = template.slice(offset, offset + 4);
    offset += 4;
    
    // Find modality by magic bytes
    for (const [modality, modalityMagic] of Iso19794p1v2011ModalityMagic) {
      if (magic.equals(modalityMagic)) {
        t.modality = modality;
        break;
      }
    }
    
    if (t.modality === null) {
      handler.handle(new Error('Unrecognized modality-specific file signature.'));
    }
    
    // VERSION (4 bytes)
    const version = template.slice(offset, offset + 4);
    offset += 4;
    
    t.versionMajor = (version[0] - '0'.charCodeAt(0)) * 10 + (version[1] - '0'.charCodeAt(0));
    t.versionMinor = version[2] - '0'.charCodeAt(0);
    
    // LENGTH (4 bytes)
    const length = template.readUInt32BE(offset);
    offset += 4;
    
    if (length < 29) {
      handler.handle(new Error('Total length must be at least 29 bytes.'));
    }
    if (length > 12 + (template.length - offset)) {
      handler.handle(new Error('Total length indicates trimmed template.'));
    }
    
    // SAMPLECOUNT (2 bytes)
    const count = template.readUInt16BE(offset);
    offset += 2;
    
    // CERTFLAG (1 byte)
    const certFlag = template.readUInt8(offset);
    offset += 1;
    
    if (certFlag >= 2) {
      handler.handle(new Error('Certification flag must be either 0 or 1.'));
    }
    if (!format.hasCertificates && certFlag !== 0) {
      handler.handle(new Error('Certificates cannot be present in this modality-specific format.'));
    }
    
    // EXTRA (format-specific header)
    if (format.extraHeaderLength > 0) {
      t.extra = template.slice(offset, offset + format.extraHeaderLength);
      offset += format.extraHeaderLength;
    }
    
    // SAMPLES
    for (let i = 0; i < count; i++) {
      const { sample, newOffset } = Iso19794p1v2011Sample.read(template, offset, handler, format, certFlag !== 0);
      t.samples.push(sample);
      offset = newOffset;
    }
    
    // Check for extra data
    if (offset !== template.length) {
      handler.handle(new Error('Extra data at the end of the template.'));
    }
    
    // Validate structure
    try {
      t.validate(format);
    } catch (ex) {
      handler.handle(ex as Error);
    }
    
    return t;
  }
  
  /**
   * Validates and serializes the template in ISO/IEC 19794-1:2011 format.
   */
  toByteArray(format: Iso19794p1v2011Format): Buffer {
    this.validate(format);
    
    const buffers: Buffer[] = [];
    
    // MAGIC (4 bytes)
    if (this.modality !== null) {
      const magic = Iso19794p1v2011ModalityMagic.get(this.modality);
      if (magic) {
        buffers.push(magic);
      }
    }
    
    // VERSION (4 bytes)
    const versionBuffer = Buffer.alloc(4);
    versionBuffer.writeUInt8(Math.floor(this.versionMajor / 10) + '0'.charCodeAt(0), 0);
    versionBuffer.writeUInt8((this.versionMajor % 10) + '0'.charCodeAt(0), 1);
    versionBuffer.writeUInt8(this.versionMinor + '0'.charCodeAt(0), 2);
    versionBuffer.writeUInt8(0, 3);
    buffers.push(versionBuffer);
    
    // LENGTH (4 bytes)
    const lengthBuffer = Buffer.alloc(4);
    lengthBuffer.writeUInt32BE(this.measure(format), 0);
    buffers.push(lengthBuffer);
    
    // SAMPLECOUNT (2 bytes)
    const countBuffer = Buffer.alloc(2);
    countBuffer.writeUInt16BE(this.samples.length, 0);
    buffers.push(countBuffer);
    
    // CERTFLAG (1 byte)
    buffers.push(Buffer.from([format.hasCertificates ? 1 : 0]));
    
    // EXTRA (format-specific header)
    if (format.extraHeaderLength > 0 && this.extra) {
      buffers.push(this.extra);
    }
    
    // SAMPLES
    for (const sample of this.samples) {
      buffers.push(sample.write(format));
    }
    
    return Buffer.concat(buffers);
  }
  
  private measure(format: Iso19794p1v2011Format): number {
    let length = 15; // MAGIC(4) + VERSION(4) + LENGTH(4) + SAMPLECOUNT(2) + CERTFLAG(1)
    length += format.extraHeaderLength;
    
    for (const sample of this.samples) {
      length += sample.measure(format);
    }
    
    return length;
  }
  
  private validate(format: Iso19794p1v2011Format): void {
    if (this.modality === null) {
      throw new Error('Modality type must be non-null.');
    }
    
    if (this.versionMajor < 0 || this.versionMajor > 99) {
      throw new Error('Major version must be in range 0 through 99.');
    }
    
    if (this.versionMinor < 0 || this.versionMinor > 9) {
      throw new Error('Minor version must be in range 0 through 9.');
    }
    
    if (format.extraHeaderLength > 0) {
      if (!this.extra) {
        throw new Error('Extra header data must be non-null.');
      }
      if (this.extra.length !== format.extraHeaderLength) {
        throw new Error('Extra header data must have correct length.');
      }
    } else {
      if (this.extra !== null) {
        throw new Error('No extra header data is allowed.');
      }
    }
    
    if (this.samples.length > 0xFFFF) {
      throw new Error('Biometric sample count must be a 16-bit unsigned number.');
    }
    
    for (const sample of this.samples) {
      sample.validate(format);
    }
  }
}

