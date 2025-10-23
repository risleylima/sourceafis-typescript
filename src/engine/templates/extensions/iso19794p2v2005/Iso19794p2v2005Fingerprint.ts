// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Iso19794p2v2005Position } from './Iso19794p2v2005Position';
import { Iso19794p2v2005ScanType } from './Iso19794p2v2005ScanType';
import { Iso19794p2v2005Minutia } from './Iso19794p2v2005Minutia';
import { Iso19794p2v2005Extension } from './Iso19794p2v2005Extension';
import { Iso19794p2v2005CountExtension } from './Iso19794p2v2005CountExtension';
import { Iso19794p2v2005CoreDeltaExtension } from './Iso19794p2v2005CoreDeltaExtension';
import { Iso19794p2v2005ZonalExtension } from './Iso19794p2v2005ZonalExtension';
import { ExceptionHandler } from '../../TemplateCodec';

/**
 * Fingerprint (FINGERPRINT).
 * Baseado em fingerprintio-java/Iso19794p2v2005Fingerprint.java
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2005#fingerprint
 */
export class Iso19794p2v2005Fingerprint {
  /**
   * Finger position on hands (POSITION).
   * Defaults to UNKNOWN.
   */
  position: Iso19794p2v2005Position = Iso19794p2v2005Position.UNKNOWN;
  
  /**
   * Finger view number (VIEWOFFSET).
   */
  view: number = 0;
  
  /**
   * Impression type (SAMPLETYPE).
   * Defaults to LIVE_PLAIN.
   */
  scanType: Iso19794p2v2005ScanType = Iso19794p2v2005ScanType.LIVE_PLAIN;
  
  /**
   * Fingerprint quality (FPQUALITY).
   * Defaults to 100.
   */
  quality: number = 100;
  
  /**
   * List of minutiae (MINUTIA).
   */
  minutiae: Iso19794p2v2005Minutia[] = [];
  
  /**
   * Ridge count extension (RCOUNTEXT).
   * This field is null if ridge count extension is not present.
   */
  counts: Iso19794p2v2005CountExtension | null = null;
  
  /**
   * Core and delta extension (COREDELTA).
   * This field is null if core and delta extension is not present.
   */
  coredelta: Iso19794p2v2005CoreDeltaExtension | null = null;
  
  /**
   * Zonal quality extension (ZONALEXT).
   * This field is null if zonal quality extension is not present.
   */
  zones: Iso19794p2v2005ZonalExtension | null = null;
  
  /**
   * List of extension data blocks (EXTENSION).
   */
  extensions: Iso19794p2v2005Extension[] = [];
  
  constructor() {}
  
  static read(data: Buffer, offset: number, width: number, height: number, handler: ExceptionHandler): { fingerprint: Iso19794p2v2005Fingerprint; newOffset: number } {
    const fp = new Iso19794p2v2005Fingerprint();
    
    // POSITION (1 byte)
    const positionCode = data.readUInt8(offset);
    fp.position = positionCode as Iso19794p2v2005Position;
    offset += 1;
    
    // VIEWOFFSET (4 bits) + SAMPLETYPE (4 bits)
    const offsetAndType = data.readUInt8(offset);
    fp.view = offsetAndType >> 4;
    const scanTypeCode = offsetAndType & 0x0F;
    fp.scanType = scanTypeCode as Iso19794p2v2005ScanType;
    offset += 1;
    
    // FPQUALITY (1 byte)
    fp.quality = data.readUInt8(offset);
    offset += 1;
    
    // MINCOUNT (1 byte)
    const minutiaeCount = data.readUInt8(offset);
    offset += 1;
    
    // MINUTIA records
    for (let i = 0; i < minutiaeCount; i++) {
      const { minutia, newOffset } = Iso19794p2v2005Minutia.read(data, offset, handler);
      fp.minutiae.push(minutia);
      offset = newOffset;
    }
    
    // EXTBYTES (2 bytes)
    const totalBytes = data.readUInt16BE(offset);
    offset += 2;
    
    // Read all extension blocks (with try-catch like Java linha 72-88)
    try {
      let readBytes = 0;
      
      while (readBytes < totalBytes) {
        const { extension, newOffset } = Iso19794p2v2005Extension.read(data, offset);
        
        if (extension.type === Iso19794p2v2005CountExtension.IDENTIFIER) {
          try {
            fp.counts = Iso19794p2v2005CountExtension.fromExtension(extension.data, handler);
          } catch (error) {
            handler.handle(error as Error);
            fp.extensions.push(extension);
          }
        } else if (extension.type === Iso19794p2v2005CoreDeltaExtension.IDENTIFIER) {
          try {
            fp.coredelta = Iso19794p2v2005CoreDeltaExtension.fromExtension(extension.data, handler);
          } catch (error) {
            handler.handle(error as Error);
            fp.extensions.push(extension);
          }
        } else if (extension.type === Iso19794p2v2005ZonalExtension.IDENTIFIER) {
          try {
            fp.zones = Iso19794p2v2005ZonalExtension.fromExtension(extension.data, width, height, handler);
          } catch (error) {
            handler.handle(error as Error);
            fp.extensions.push(extension);
          }
        } else {
          fp.extensions.push(extension);
        }
        
        readBytes += extension.measure();
        offset = newOffset;
      }
    } catch (ex) {
      handler.handle(new Error('Failed to parse extension data.'));
    }
    
    return { fingerprint: fp, newOffset: offset };
  }
  
  write(): Buffer {
    const buffers: Buffer[] = [];
    
    // POSITION (1 byte)
    buffers.push(Buffer.from([this.position]));
    
    // VIEWOFFSET (4 bits) + SAMPLETYPE (4 bits)
    buffers.push(Buffer.from([(this.view << 4) | this.scanType]));
    
    // FPQUALITY (1 byte)
    buffers.push(Buffer.from([this.quality]));
    
    // MINCOUNT (1 byte)
    buffers.push(Buffer.from([this.minutiae.length]));
    
    // MINUTIA records
    for (const minutia of this.minutiae) {
      buffers.push(minutia.write());
    }
    
    // EXTBYTES (2 bytes)
    const extBytes = this.extensionBytes();
    const extBytesBuffer = Buffer.alloc(2);
    extBytesBuffer.writeUInt16BE(extBytes, 0);
    buffers.push(extBytesBuffer);
    
    // Extensions
    if (this.counts) {
      buffers.push(this.counts.toExtension().write());
    }
    if (this.coredelta) {
      buffers.push(this.coredelta.toExtension().write());
    }
    if (this.zones) {
      buffers.push(this.zones.toExtension().write());
    }
    for (const extension of this.extensions) {
      buffers.push(extension.write());
    }
    
    return Buffer.concat(buffers);
  }
  
  measure(): number {
    let length = 6; // Header fields
    length += 6 * this.minutiae.length;
    length += this.extensionBytes();
    return length;
  }
  
  validate(width: number, height: number): void {
    if (this.position === null || this.position === undefined) {
      throw new Error('Finger position must be non-null (even if unknown).');
    }
    if (this.view < 0 || this.view > 15) {
      throw new Error('View offset must be an unsigned 4-bit number.');
    }
    if (this.scanType === null || this.scanType === undefined) {
      throw new Error('Scan type must be non-null.');
    }
    if (this.quality < 0 || this.quality > 100) {
      throw new Error('Fingerprint quality must be in range 0 through 100.');
    }
    if (this.minutiae.length > 255) {
      throw new Error('There cannot be more than 255 minutiae.');
    }
    
    for (const minutia of this.minutiae) {
      minutia.validate(width, height);
    }
    
    if (this.counts) {
      this.counts.validate(this.minutiae.length);
    }
    
    if (this.coredelta) {
      this.coredelta.validate(width, height);
    }
    
    if (this.zones) {
      this.zones.validate(width, height);
    }
    
    for (const extension of this.extensions) {
      extension.validate();
    }
    
    if (this.extensionBytes() > 0xFFFF) {
      throw new Error('Total size of all extension blocks must a 16-bit number.');
    }
    
    if (this.coredelta && this.coredelta.cores.length === 0) {
      throw new Error('Not strictly compliant template. Core count is zero.');
    }
  }
  
  private extensionBytes(): number {
    let bytes = 0;
    
    for (const extension of this.extensions) {
      bytes += extension.measure();
    }
    
    if (this.counts) {
      bytes += this.counts.measure();
    }
    
    if (this.coredelta) {
      bytes += this.coredelta.measure();
    }
    
    if (this.zones) {
      bytes += this.zones.measure();
    }
    
    return bytes;
  }
}

