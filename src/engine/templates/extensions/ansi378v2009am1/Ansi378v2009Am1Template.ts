// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Ansi378v2009Am1Fingerprint } from './Ansi378v2009Am1Fingerprint';
import { ExceptionHandler } from '../../TemplateCodec';
import { IbiaOrganizations } from '../../common';

/**
 * ANSI INCITS 378-2009Am1 template.
 * Baseado em fingerprintio-java/Ansi378v2009Am1Template.java
 * 
 * @see https://templates.machinezoo.com/ansi378-2009Am1
 */
export class Ansi378v2009Am1Template {
  private static readonly MAGIC = Buffer.from([0x46, 0x4D, 0x52, 0x00, 0x30, 0x33, 0x35, 0x00]); // 'FMR\0035\0'
  
  vendorId: number = IbiaOrganizations.UNKNOWN;
  subformat: number = 0;
  sensorCertified: boolean = false;
  sensorId: number = 0;
  fingerprints: Ansi378v2009Am1Fingerprint[] = [];
  
  constructor() {}
  
  static accepts(template: Buffer): boolean {
    if (template.length < Ansi378v2009Am1Template.MAGIC.length) {
      return false;
    }
    
    if (!template.slice(0, Ansi378v2009Am1Template.MAGIC.length).equals(Ansi378v2009Am1Template.MAGIC)) {
      return false;
    }
    
    // Differentiate from ISO 19794-2:2011
    try {
      let offset = Ansi378v2009Am1Template.MAGIC.length;
      const total = template.readUInt32BE(offset);
      offset += 4;
      
      const count = template.readUInt16BE(offset);
      offset += 2;
      offset += 1; // Skip reserved
      
      let sum = 0;
      for (let i = 0; i < count; i++) {
        const length = template.readUInt32BE(offset);
        if (length < 34) {
          return true;
        }
        sum += length;
        offset += length;
      }
      
      return total !== 15 + sum;
    } catch (error) {
      return true;
    }
  }
  
  static decode(template: Buffer, handler: ExceptionHandler): Ansi378v2009Am1Template {
    if (!Ansi378v2009Am1Template.accepts(template)) {
      throw new Error('This is not an ANSI INCITS 378-2009Am1 template.');
    }
    
    const t = new Ansi378v2009Am1Template();
    let offset = 0;
    
    // Skip MAGIC
    offset += Ansi378v2009Am1Template.MAGIC.length;
    
    // LENGTH (4 bytes)
    const length = template.readUInt32BE(offset);
    offset += 4;
    
    if (length < 21) {
      handler.handle(new Error('Total length must be at least 21 bytes.'));
    }
    
    // VENDOR (2 bytes)
    t.vendorId = template.readUInt16BE(offset);
    offset += 2;
    
    // SUBFORMAT (2 bytes)
    t.subformat = template.readUInt16BE(offset);
    offset += 2;
    
    // DEVSTAMP (1 byte)
    const certification = template.readUInt8(offset);
    t.sensorCertified = (certification & 0x80) !== 0;
    
    // Validate sensor compliance bits (bits 6-0 must be 0)
    if ((certification & 0x7F) !== 0) {
      handler.handle(new Error('Unrecognized sensor compliance bits.'));
    }
    
    offset += 1;
    
    // DEVID (2 bytes)
    t.sensorId = template.readUInt16BE(offset);
    offset += 2;
    
    // FPCOUNT (1 byte)
    const fpCount = template.readUInt8(offset);
    offset += 1;
    
    // Reserved (1 byte)
    offset += 1;
    
    // FINGERPRINT records
    for (let i = 0; i < fpCount; i++) {
      const { fingerprint, newOffset } = Ansi378v2009Am1Fingerprint.read(template, offset, handler);
      t.fingerprints.push(fingerprint);
      offset = newOffset;
    }
    
    if (offset !== template.length) {
      handler.handle(new Error('Extra data at the end of the template.'));
    }
    
    try {
      t.validate();
    } catch (error) {
      handler.handle(error as Error);
    }
    
    return t;
  }
  
  toByteArray(): Buffer {
    this.validate();
    
    const buffers: Buffer[] = [];
    
    // MAGIC
    buffers.push(Ansi378v2009Am1Template.MAGIC);
    
    // LENGTH (4 bytes)
    const lengthBuffer = Buffer.alloc(4);
    lengthBuffer.writeUInt32BE(this.measure(), 0);
    buffers.push(lengthBuffer);
    
    // VENDOR
    const vendorBuffer = Buffer.alloc(2);
    vendorBuffer.writeUInt16BE(this.vendorId, 0);
    buffers.push(vendorBuffer);
    
    // SUBFORMAT
    const subformatBuffer = Buffer.alloc(2);
    subformatBuffer.writeUInt16BE(this.subformat, 0);
    buffers.push(subformatBuffer);
    
    // DEVSTAMP
    buffers.push(Buffer.from([this.sensorCertified ? 0x80 : 0x00]));
    
    // DEVID
    const sensorBuffer = Buffer.alloc(2);
    sensorBuffer.writeUInt16BE(this.sensorId, 0);
    buffers.push(sensorBuffer);
    
    // FPCOUNT
    buffers.push(Buffer.from([this.fingerprints.length]));
    
    // Reserved
    buffers.push(Buffer.from([0x00]));
    
    // FINGERPRINT records
    for (const fp of this.fingerprints) {
      buffers.push(fp.write());
    }
    
    return Buffer.concat(buffers);
  }
  
  private measure(): number {
    let length = 21; // Header: 8 (magic) + 4 (length) + 9 (vendor+subformat+sensor+count+reserved)
    for (const fp of this.fingerprints) {
      length += fp.measure();
    }
    return length;
  }
  
  private validate(): void {
    if (this.vendorId === 0 || this.vendorId > 0xFFFF) {
      throw new Error('Vendor ID must be a non-zero unsigned 16-bit number.');
    }
    if (this.subformat < 0 || this.subformat > 0xFFFF) {
      throw new Error('Vendor subformat must be an unsigned 16-bit number.');
    }
    if (this.sensorId < 0 || this.sensorId > 0xFFFF) {
      throw new Error('Sensor ID must be an unsigned 16-bit number.');
    }
    if (this.fingerprints.length > 255) {
      throw new Error('There cannot be more than 255 fingerprints.');
    }
    
    if (this.fingerprints.length === 0) {
      throw new Error('At least one fingerprint must be present in the template.');
    }
    
    // Validate cada fingerprint
    for (const fp of this.fingerprints) {
      fp.validate();
    }
    
    // Check unique combination of position + view
    const distinctCount = new Set(this.fingerprints.map(fp => (fp.position << 16) + fp.view)).size;
    if (this.fingerprints.length !== distinctCount) {
      throw new Error('Every fingerprint must have a unique combination of finger position and view offset.');
    }
    
    // Check view contiguity, sorting, and grouping (IDÊNTICO ao 2009)
    const byPosition = new Map<number, Ansi378v2009Am1Fingerprint[]>();
    for (const fp of this.fingerprints) {
      if (!byPosition.has(fp.position)) {
        byPosition.set(fp.position, []);
      }
      byPosition.get(fp.position)!.push(fp);
    }
    
    for (const [, fps] of byPosition) {
      for (let i = 0; i < fps.length; i++) {
        // View numbers must be contiguous starting from zero
        if (fps[i].view < 0 || fps[i].view >= fps.length) {
          throw new Error('Fingerprint view numbers must be assigned contiguously, starting from zero.');
        }
        
        // Fingerprints must be sorted by view
        const sorted = [...fps].sort((a, b) => a.view - b.view);
        for (let j = 0; j < fps.length; j++) {
          if (fps[j].view !== sorted[j].view) {
            throw new Error('Fingerprints with the same finger position must be sorted by view number.');
          }
        }
        
        // Fingerprints with same position must be listed together
        const firstIdx = this.fingerprints.indexOf(fps[0]);
        const lastIdx = this.fingerprints.indexOf(fps[fps.length - 1]);
        if (firstIdx + fps.length - 1 !== lastIdx) {
          throw new Error('Fingerprints with the same finger position must be listed in the template together.');
        }
      }
    }
  }
}

