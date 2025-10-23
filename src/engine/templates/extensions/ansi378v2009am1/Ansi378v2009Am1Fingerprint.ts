// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Ansi378v2009Am1Position } from './Ansi378v2009Am1Position';
import { Ansi378v2009Am1ScanType } from './Ansi378v2009Am1ScanType';
import { Ansi378v2009Am1Minutia } from './Ansi378v2009Am1Minutia';
import { Ansi378v2009Am1Extension } from './Ansi378v2009Am1Extension';
import { Ansi378v2009Am1CountExtension } from './Ansi378v2009Am1CountExtension';
import { Ansi378v2009Am1CoreDeltaExtension } from './Ansi378v2009Am1CoreDeltaExtension';
import { ExceptionHandler } from '../../TemplateCodec';
import { IbiaOrganizations, IbiaQualityAlgorithms } from '../../common';

/**
 * Fingerprint (FINGERPRINT).
 * Baseado em fingerprintio-java/Ansi378v2009Am1Fingerprint.java
 * 
 * @see https://templates.machinezoo.com/ansi378-2009Am1#fingerprint
 */
export class Ansi378v2009Am1Fingerprint {
  position: Ansi378v2009Am1Position = Ansi378v2009Am1Position.UNKNOWN;
  view: number = 0;
  scanType: Ansi378v2009Am1ScanType = Ansi378v2009Am1ScanType.LIVE_PLAIN;
  quality: number = 254;
  qualityVendorId: number = IbiaOrganizations.UNKNOWN;
  qualityAlgorithmId: number = IbiaQualityAlgorithms.UNKNOWN;
  width: number = 0;
  height: number = 0;
  resolutionX: number = 197;
  resolutionY: number = 197;
  minutiae: Ansi378v2009Am1Minutia[] = [];
  counts: Ansi378v2009Am1CountExtension | null = null;
  coredelta: Ansi378v2009Am1CoreDeltaExtension | null = null;
  extensions: Ansi378v2009Am1Extension[] = [];
  
  constructor() {}
  
  static read(data: Buffer, offset: number, handler: ExceptionHandler): { fingerprint: Ansi378v2009Am1Fingerprint; newOffset: number } {
    const fp = new Ansi378v2009Am1Fingerprint();
    
    fp.position = data.readUInt8(offset) as Ansi378v2009Am1Position;
    offset += 1;
    
    fp.view = data.readUInt8(offset);
    offset += 1;
    
    fp.scanType = data.readUInt8(offset) as Ansi378v2009Am1ScanType;
    offset += 1;
    
    fp.quality = data.readUInt8(offset);
    offset += 1;
    
    fp.qualityVendorId = data.readUInt16BE(offset);
    offset += 2;
    
    fp.qualityAlgorithmId = data.readUInt16BE(offset);
    offset += 2;
    
    fp.width = data.readUInt16BE(offset);
    offset += 2;
    
    fp.height = data.readUInt16BE(offset);
    offset += 2;
    
    fp.resolutionX = data.readUInt16BE(offset);
    offset += 2;
    
    fp.resolutionY = data.readUInt16BE(offset);
    offset += 2;
    
    const minutiaeCount = data.readUInt8(offset);
    offset += 1;
    
    for (let i = 0; i < minutiaeCount; i++) {
      const { minutia, newOffset } = Ansi378v2009Am1Minutia.read(data, offset, handler);
      fp.minutiae.push(minutia);
      offset = newOffset;
    }
    
    const totalBytes = data.readUInt16BE(offset);
    offset += 2;
    
    let readBytes = 0;
    while (readBytes < totalBytes) {
      const { extension, newOffset } = Ansi378v2009Am1Extension.read(data, offset);
      
      if (extension.type === Ansi378v2009Am1CountExtension.IDENTIFIER) {
        try {
          fp.counts = Ansi378v2009Am1CountExtension.fromExtension(extension.data, handler);
        } catch (error) {
          handler.handle(error as Error);
          fp.extensions.push(extension);
        }
      } else if (extension.type === Ansi378v2009Am1CoreDeltaExtension.IDENTIFIER) {
        try {
          fp.coredelta = Ansi378v2009Am1CoreDeltaExtension.fromExtension(extension.data, handler);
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
      handler.handle(new Error("Total length of extension data doesn't match the sum of extension block lengths."));
    }
    
    return { fingerprint: fp, newOffset: offset };
  }
  
  write(): Buffer {
    const buffers: Buffer[] = [];
    
    buffers.push(Buffer.from([this.position]));
    buffers.push(Buffer.from([this.view]));
    buffers.push(Buffer.from([this.scanType]));
    buffers.push(Buffer.from([this.quality]));
    
    const vendorBuffer = Buffer.alloc(2);
    vendorBuffer.writeUInt16BE(this.qualityVendorId, 0);
    buffers.push(vendorBuffer);
    
    const algoBuffer = Buffer.alloc(2);
    algoBuffer.writeUInt16BE(this.qualityAlgorithmId, 0);
    buffers.push(algoBuffer);
    
    const sizeBuffer = Buffer.alloc(8);
    sizeBuffer.writeUInt16BE(this.width, 0);
    sizeBuffer.writeUInt16BE(this.height, 2);
    sizeBuffer.writeUInt16BE(this.resolutionX, 4);
    sizeBuffer.writeUInt16BE(this.resolutionY, 6);
    buffers.push(sizeBuffer);
    
    buffers.push(Buffer.from([this.minutiae.length]));
    
    for (const minutia of this.minutiae) {
      buffers.push(minutia.write());
    }
    
    const extBytes = this.extensionBytes();
    const extBytesBuffer = Buffer.alloc(2);
    extBytesBuffer.writeUInt16BE(extBytes, 0);
    buffers.push(extBytesBuffer);
    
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
    let length = 19; // Header fields for ANSI 2009 AM1 (mesmo que 2009)
    length += 6 * this.minutiae.length;
    length += this.extensionBytes();
    return length;
  }
  
  validate(): void {
    if (this.position === null || this.position === undefined) {
      throw new Error('Finger position must be non-null (even if unknown).');
    }
    if (this.view < 0 || this.view > 15) {
      throw new Error('View offset must be an unsigned 4-bit number.');
    }
    if (this.scanType === null || this.scanType === undefined) {
      throw new Error('Scan type must be non-null.');
    }
    if (!((this.quality >= 0 && this.quality <= 100) || this.quality === 254 || this.quality === 255)) {
      throw new Error('Fingerprint quality must be in range 0 through 100 or one of the special values 254 and 255.');
    }
    if (this.qualityVendorId === 0 || this.qualityVendorId > 0xFFFF) {
      throw new Error('Quality algorithm vendor ID must a non-zero unsigned 16-bit number.');
    }
    if (this.qualityAlgorithmId < 0 || this.qualityAlgorithmId > 0xFFFF) {
      throw new Error('Quality algorithm ID must an unsigned 16-bit number.');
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
    if (this.minutiae.length > 255) {
      throw new Error('There cannot be more than 255 minutiae.');
    }
    
    for (const minutia of this.minutiae) {
      minutia.validate(this.width, this.height);
    }
    
    if (this.counts) {
      this.counts.validate(this.minutiae.length);
    }
    
    if (this.coredelta) {
      this.coredelta.validate(this.width, this.height);
    }
    
    for (const extension of this.extensions) {
      extension.validate();
    }
    
    if (this.extensionBytes() > 0xFFFF) {
      throw new Error('Total size of all extension blocks must a 16-bit number.');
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

