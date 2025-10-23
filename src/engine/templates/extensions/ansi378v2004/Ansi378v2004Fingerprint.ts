// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Ansi378v2004Position } from './Ansi378v2004Position';
import { Ansi378v2004ScanType } from './Ansi378v2004ScanType';
import { Ansi378v2004Minutia } from './Ansi378v2004Minutia';
import { Ansi378v2004Extension } from './Ansi378v2004Extension';
import { Ansi378v2004CountExtension } from './Ansi378v2004CountExtension';
import { Ansi378v2004CoreDeltaExtension } from './Ansi378v2004CoreDeltaExtension';
import { ExceptionHandler } from '../../TemplateCodec';

/**
 * Fingerprint (FINGERPRINT).
 * Baseado em fingerprintio-java/Ansi378v2004Fingerprint.java
 * 
 * @see https://templates.machinezoo.com/ansi378-2004#fingerprint
 */
export class Ansi378v2004Fingerprint {
  /**
   * Finger position on hands (POSITION).
   * Defaults to UNKNOWN.
   */
  position: Ansi378v2004Position = Ansi378v2004Position.UNKNOWN;
  
  /**
   * Finger view number (VIEWOFFSET).
   */
  view: number = 0;
  
  /**
   * Impression type (SAMPLETYPE).
   * Defaults to LIVE_PLAIN.
   */
  scanType: Ansi378v2004ScanType = Ansi378v2004ScanType.LIVE_PLAIN;
  
  /**
   * Fingerprint quality (FPQUALITY).
   * Defaults to 100.
   */
  quality: number = 100;
  
  /**
   * List of minutiae (MINUTIA).
   */
  minutiae: Ansi378v2004Minutia[] = [];
  
  /**
   * Ridge count extension (RCOUNTEXT).
   * This field is null if ridge count extension is not present.
   */
  counts: Ansi378v2004CountExtension | null = null;
  
  /**
   * Core and delta extension (COREDELTA).
   * This field is null if core and delta extension is not present.
   */
  coredelta: Ansi378v2004CoreDeltaExtension | null = null;
  
  /**
   * List of extension data blocks (EXTENSION).
   */
  extensions: Ansi378v2004Extension[] = [];
  
  constructor() {}
  
  static read(data: Buffer, offset: number, handler: ExceptionHandler): { fingerprint: Ansi378v2004Fingerprint; newOffset: number } {
    const fp = new Ansi378v2004Fingerprint();
    
    // POSITION (1 byte)
    const positionCode = data.readUInt8(offset);
    fp.position = positionCode as Ansi378v2004Position;
    offset += 1;
    
    // VIEWOFFSET (4 bits) + SAMPLETYPE (4 bits)
    const offsetAndType = data.readUInt8(offset);
    fp.view = offsetAndType >> 4;
    const scanTypeCode = offsetAndType & 0x0F;
    fp.scanType = scanTypeCode as Ansi378v2004ScanType;
    offset += 1;
    
    // FPQUALITY (1 byte)
    fp.quality = data.readUInt8(offset);
    offset += 1;
    
    // MINCOUNT (1 byte)
    const minutiaeCount = data.readUInt8(offset);
    offset += 1;
    
    // MINUTIA records
    for (let i = 0; i < minutiaeCount; i++) {
      const { minutia, newOffset } = Ansi378v2004Minutia.read(data, offset, handler);
      fp.minutiae.push(minutia);
      offset = newOffset;
    }
    
    // EXTBYTES (2 bytes)
    const totalBytes = data.readUInt16BE(offset);
    offset += 2;
    
    let readBytes = 0;
    
    // Read extensions
    while (readBytes < totalBytes) {
      const { extension, newOffset } = Ansi378v2004Extension.read(data, offset);
      
      if (extension.type === Ansi378v2004CountExtension.IDENTIFIER) {
        try {
          fp.counts = Ansi378v2004CountExtension.fromExtension(extension.data, handler);
        } catch (error) {
          handler.handle(error as Error);
          fp.extensions.push(extension);
        }
      } else if (extension.type === Ansi378v2004CoreDeltaExtension.IDENTIFIER) {
        try {
          fp.coredelta = Ansi378v2004CoreDeltaExtension.fromExtension(extension.data, handler);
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
    
    if (readBytes !== totalBytes) {
      const error = new Error("Total length of extension data doesn't match the sum of extension block lengths.");
      handler.handle(error);
    }
    
    return { fingerprint: fp, newOffset: offset };
  }
  
  write(): Buffer {
    const buffers: Buffer[] = [];
    
    // POSITION (1 byte)
    buffers.push(Buffer.from([this.position]));
    
    // VIEWOFFSET (4 bits) + SAMPLETYPE (4 bits)  
    // Java usa scanType.code, mas como nosso enum já tem valores numéricos, funciona direto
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
    
    return bytes;
  }
}

