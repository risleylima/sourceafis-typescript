// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Ansi378v2004Fingerprint } from './Ansi378v2004Fingerprint';
import { ExceptionHandler } from '../../TemplateCodec';
import { IbiaOrganizations } from '../../common';

/**
 * ANSI INCITS 378-2004 template.
 * Baseado em fingerprintio-java/Ansi378v2004Template.java
 * 
 * @see https://templates.machinezoo.com/ansi378-2004
 */
export class Ansi378v2004Template {
  private static readonly MAGIC = Buffer.from([0x46, 0x4D, 0x52, 0x00, 0x30, 0x32, 0x30, 0x00]); // 'FMR\0020\0'
  
  /**
   * Vendor ID (VENDOR).
   * Defaults to IbiaOrganizations.UNKNOWN.
   */
  vendorId: number = IbiaOrganizations.UNKNOWN;
  
  /**
   * Vendor-specified subformat (SUBFORMAT).
   */
  subformat: number = 0;
  
  /**
   * Indicates that the fingerprint reader has certificate of compliance.
   * This is the top bit of DEVSTAMP field.
   */
  sensorCertified: boolean = false;
  
  /**
   * Sensor ID (DEVID).
   */
  sensorId: number = 0;
  
  /**
   * Image width (WIDTH).
   */
  width: number = 0;
  
  /**
   * Image height (HEIGHT).
   */
  height: number = 0;
  
  /**
   * Horizontal pixel density (RESOLUTIONX).
   * Defaults to 197 (500dpi).
   */
  resolutionX: number = 197;
  
  /**
   * Vertical pixel density (RESOLUTIONY).
   * Defaults to 197 (500dpi).
   */
  resolutionY: number = 197;
  
  /**
   * List of fingerprints (FINGERPRINT).
   */
  fingerprints: Ansi378v2004Fingerprint[] = [];
  
  constructor() {}
  
  /**
   * Checks whether provided template is an ANSI INCITS 378-2004 template.
   */
  static accepts(template: Buffer): boolean {
    if (template.length < Ansi378v2004Template.MAGIC.length + 4) {
      return false;
    }
    
    if (!template.slice(0, Ansi378v2004Template.MAGIC.length).equals(Ansi378v2004Template.MAGIC)) {
      return false;
    }
    
    let offset = Ansi378v2004Template.MAGIC.length;
    
    // Differentiate from ISO 19794-2 by examining the length field
    const bytes01 = template.readUInt16BE(offset);
    
    if (bytes01 >= 26) {
      // Too big for ISO 19794-2. It's indeed ANSI 378-2004 with 2-byte length field.
      return true;
    } else if (bytes01 > 0) {
      // Invalid length field for ANSI 378. Must be ISO 19794-2.
      return false;
    } else {
      const bytes23 = template.readUInt16BE(offset + 2);
      if (bytes23 >= 24) {
        // Too big for ANSI 378. Must be ISO 19794-2.
        return false;
      } else {
        // It's ANSI 378-2004 with 6-byte length field.
        return true;
      }
    }
  }
  
  static decode(template: Buffer, handler: ExceptionHandler): Ansi378v2004Template {
    if (!Ansi378v2004Template.accepts(template)) {
      throw new Error('This is not an ANSI INCITS 378-2004 template.');
    }
    
    const t = new Ansi378v2004Template();
    let offset = 0;
    
    // Skip MAGIC
    offset += Ansi378v2004Template.MAGIC.length;
    
    // Skip length field
    offset = Ansi378v2004Template.skipLength(template, offset, handler);
    
    // VENDOR (2 bytes)
    t.vendorId = template.readUInt16BE(offset);
    offset += 2;
    
    // SUBFORMAT (2 bytes)
    t.subformat = template.readUInt16BE(offset);
    offset += 2;
    
    // DEVSTAMP + DEVID (2 bytes)
    let sensorInfo = template.readUInt16BE(offset);
    t.sensorCertified = (sensorInfo & 0x8000) !== 0;
    
    // Validate sensor compliance bits (bits 14-12 must be 0)
    if ((sensorInfo & 0x7000) !== 0) {
      handler.handle(new Error('Unrecognized sensor compliance bits.'));
    }
    
    t.sensorId = sensorInfo & 0x0FFF;
    offset += 2;
    
    // WIDTH (2 bytes)
    t.width = template.readUInt16BE(offset);
    offset += 2;
    
    // HEIGHT (2 bytes)
    t.height = template.readUInt16BE(offset);
    offset += 2;
    
    // RESOLUTIONX (2 bytes)
    t.resolutionX = template.readUInt16BE(offset);
    offset += 2;
    
    // RESOLUTIONY (2 bytes)
    t.resolutionY = template.readUInt16BE(offset);
    offset += 2;
    
    // FPCOUNT (1 byte)
    const fpCount = template.readUInt8(offset);
    offset += 1;
    
    // Reserved (1 byte)
    offset += 1;
    
    // FINGERPRINT records
    for (let i = 0; i < fpCount; i++) {
      const { fingerprint, newOffset } = Ansi378v2004Fingerprint.read(template, offset, handler);
      t.fingerprints.push(fingerprint);
      offset = newOffset;
    }
    
    if (offset !== template.length) {
      const error = new Error('Extra data at the end of the template.');
      handler.handle(error);
    }
    
    // Validate structure
    try {
      t.validate();
    } catch (error) {
      handler.handle(error as Error);
    }
    
    return t;
  }
  
  private static skipLength(template: Buffer, offset: number, handler: ExceptionHandler): number {
    const available = template.length - offset;
    let length = template.readUInt16BE(offset);
    offset += 2;
    
    if (length === 0) {
      // Zero 2-byte length means this template has a 6-byte length field
      length = (template.readUInt16BE(offset) << 16) | template.readUInt16BE(offset + 2);
      offset += 4;
      
      if (length < 0x10000) {
        handler.handle(new Error('Not strictly compliant template: 6-byte length field should have value of at least 0x10000.'));
      }
    }
    
    if (length < 26) {
      handler.handle(new Error('Total length must be at least 26 bytes.'));
    }
    
    if (length > Ansi378v2004Template.MAGIC.length + available) {
      handler.handle(new Error('Total length indicates trimmed template.'));
    }
    
    return offset;
  }
  
  toByteArray(): Buffer {
    this.validate();
    
    const buffers: Buffer[] = [];
    
    // MAGIC
    buffers.push(Ansi378v2004Template.MAGIC);
    
    // LENGTH
    const length = this.measure();
    if (length < 0x10000) {
      const lengthBuffer = Buffer.alloc(2);
      lengthBuffer.writeUInt16BE(length, 0);
      buffers.push(lengthBuffer);
    } else {
      buffers.push(Buffer.from([0x00, 0x00]));
      const lengthBuffer = Buffer.alloc(4);
      lengthBuffer.writeUInt32BE(length, 0);
      buffers.push(lengthBuffer);
    }
    
    // VENDOR (2 bytes)
    const vendorBuffer = Buffer.alloc(2);
    vendorBuffer.writeUInt16BE(this.vendorId, 0);
    buffers.push(vendorBuffer);
    
    // SUBFORMAT (2 bytes)
    const subformatBuffer = Buffer.alloc(2);
    subformatBuffer.writeUInt16BE(this.subformat, 0);
    buffers.push(subformatBuffer);
    
    // DEVSTAMP + DEVID (2 bytes)
    const sensorBuffer = Buffer.alloc(2);
    sensorBuffer.writeUInt16BE((this.sensorCertified ? 0x8000 : 0) | this.sensorId, 0);
    buffers.push(sensorBuffer);
    
    // WIDTH (2 bytes)
    const widthBuffer = Buffer.alloc(2);
    widthBuffer.writeUInt16BE(this.width, 0);
    buffers.push(widthBuffer);
    
    // HEIGHT (2 bytes)
    const heightBuffer = Buffer.alloc(2);
    heightBuffer.writeUInt16BE(this.height, 0);
    buffers.push(heightBuffer);
    
    // RESOLUTIONX (2 bytes)
    const resXBuffer = Buffer.alloc(2);
    resXBuffer.writeUInt16BE(this.resolutionX, 0);
    buffers.push(resXBuffer);
    
    // RESOLUTIONY (2 bytes)
    const resYBuffer = Buffer.alloc(2);
    resYBuffer.writeUInt16BE(this.resolutionY, 0);
    buffers.push(resYBuffer);
    
    // FPCOUNT (1 byte)
    buffers.push(Buffer.from([this.fingerprints.length]));
    
    // Reserved (1 byte)
    buffers.push(Buffer.from([0x00]));
    
    // FINGERPRINT records
    for (const fp of this.fingerprints) {
      buffers.push(fp.write());
    }
    
    return Buffer.concat(buffers);
  }
  
  private measure(): number {
    let length = 26;
    for (const fp of this.fingerprints) {
      length += fp.measure();
    }
    return length < 0x10000 ? length : length + 4;
  }
  
  private validate(): void {
    if (this.vendorId === 0 || this.vendorId > 0xFFFF) {
      throw new Error('Vendor ID must be a non-zero unsigned 16-bit number.');
    }
    if (this.subformat < 0 || this.subformat > 0xFFFF) {
      throw new Error('Vendor subformat must be an unsigned 16-bit number.');
    }
    if (this.sensorId < 0 || this.sensorId > 0xFFF) {
      throw new Error('Sensor ID must be an unsigned 12-bit number.');
    }
    if (this.width === 0 || this.width > 0xFFFF) {
      throw new Error('Image width must be a non-zero unsigned 16-bit number.');
    }
    if (this.height === 0 || this.height > 0xFFFF) {
      throw new Error('Image height must be a non-zero unsigned 16-bit number.');
    }
    if (this.resolutionX === 0 || this.resolutionX > 0xFFFF) {
      throw new Error('Horizontal pixel density must be a non-zero unsigned 16-bit number.');
    }
    if (this.resolutionY === 0 || this.resolutionY > 0xFFFF) {
      throw new Error('Vertical pixel density must be a non-zero unsigned 16-bit number.');
    }
    if (this.fingerprints.length > 255) {
      throw new Error('There cannot be more than 255 fingerprints.');
    }
    
    for (const fp of this.fingerprints) {
      fp.validate(this.width, this.height);
    }
    
    // Check unique combination of position + view
    const seen = new Set<number>();
    for (const fp of this.fingerprints) {
      const key = (fp.position << 16) + fp.view;
      if (seen.has(key)) {
        throw new Error('Every fingerprint must have a unique combination of finger position and view offset.');
      }
      seen.add(key);
    }
    
    // Check view numbers are contiguous for same position
    const byPosition = new Map<number, Ansi378v2004Fingerprint[]>();
    for (const fp of this.fingerprints) {
      if (!byPosition.has(fp.position)) {
        byPosition.set(fp.position, []);
      }
      byPosition.get(fp.position)!.push(fp);
    }
    
    for (const [, fps] of byPosition) {
      for (let i = 0; i < fps.length; i++) {
        if (fps[i].view < 0 || fps[i].view >= fps.length) {
          throw new Error('Fingerprint view numbers must be assigned contiguously, starting from zero.');
        }
      }
      
      // Check sorted by view
      const sorted = [...fps].sort((a, b) => a.view - b.view);
      for (let i = 0; i < fps.length; i++) {
        if (fps[i].view !== sorted[i].view) {
          throw new Error('Fingerprints with the same finger position must be sorted by view number.');
        }
      }
    }
  }
}

