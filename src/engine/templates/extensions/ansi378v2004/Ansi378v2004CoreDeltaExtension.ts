// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Ansi378v2004Core } from './Ansi378v2004Core';
import { Ansi378v2004Delta } from './Ansi378v2004Delta';
import { Ansi378v2004Extension } from './Ansi378v2004Extension';
import { ExceptionHandler } from '../../TemplateCodec';

/**
 * Core and delta extension (COREDELTA).
 * Baseado em fingerprintio-java/Ansi378v2004CoreDeltaExtension.java
 * 
 * @see https://templates.machinezoo.com/ansi378-2004#coredelta
 */
export class Ansi378v2004CoreDeltaExtension {
  static readonly IDENTIFIER = 2;
  
  /**
   * List of core points (COREDATA).
   */
  cores: Ansi378v2004Core[] = [];
  
  /**
   * List of delta points (DELTADATA).
   */
  deltas: Ansi378v2004Delta[] = [];
  
  constructor() {}
  
  static fromExtension(extensionData: Buffer, handler: ExceptionHandler): Ansi378v2004CoreDeltaExtension {
    const ext = new Ansi378v2004CoreDeltaExtension();
    let offset = 0;
    
    // COREDATA
    const coreInfo = extensionData.readUInt8(offset);
    offset += 1;
    
    const coreCount = coreInfo & 0x0F;
    const hasCoreAngles = (coreInfo & 0x40) !== 0;
    
    for (let i = 0; i < coreCount; i++) {
      const { core, newOffset } = Ansi378v2004Core.read(extensionData, offset, hasCoreAngles);
      ext.cores.push(core);
      offset = newOffset;
    }
    
    // DELTADATA
    const deltaInfo = extensionData.readUInt8(offset);
    offset += 1;
    
    const deltaCount = deltaInfo & 0x0F;
    const hasDeltaAngles = (deltaInfo & 0x40) !== 0;
    
    for (let i = 0; i < deltaCount; i++) {
      const { delta, newOffset } = Ansi378v2004Delta.read(extensionData, offset, hasDeltaAngles);
      ext.deltas.push(delta);
      offset = newOffset;
    }
    
    if (offset !== extensionData.length) {
      // NÃO lançar exceção, apenas reportar ao handler (como no Java)
      handler.handle(new Error('Extra data at the end of core/delta extension.'));
    }
    
    return ext;
  }
  
  toExtension(): Ansi378v2004Extension {
    const extension = new Ansi378v2004Extension();
    extension.type = Ansi378v2004CoreDeltaExtension.IDENTIFIER;
    extension.data = this.toByteArray();
    return extension;
  }
  
  toByteArray(): Buffer {
    const buffers: Buffer[] = [];
    
    // COREDATA
    const coreInfo = (this.hasCoreAngles() ? 0x40 : 0) | this.cores.length;
    buffers.push(Buffer.from([coreInfo]));
    
    for (const core of this.cores) {
      buffers.push(core.write());
    }
    
    // DELTADATA
    const deltaInfo = (this.hasDeltaAngles() ? 0x40 : 0) | this.deltas.length;
    buffers.push(Buffer.from([deltaInfo]));
    
    for (const delta of this.deltas) {
      buffers.push(delta.write());
    }
    
    return Buffer.concat(buffers);
  }
  
  measure(): number {
    let length = 4 + 2; // Extension header + coreInfo + deltaInfo
    length += 4 * this.cores.length;
    if (this.hasCoreAngles()) {
      length += this.cores.length;
    }
    length += 4 * this.deltas.length;
    if (this.hasDeltaAngles()) {
      length += 3 * this.deltas.length;
    }
    return length;
  }
  
  validate(width: number, height: number): void {
    for (const core of this.cores) {
      core.validate(width, height);
    }
    
    if (this.hasCoreAngles() && this.cores.some(c => c.angle === null)) {
      throw new Error('Inconsistent core angle information. Either all cores should have angle or none should.');
    }
    
    if (this.cores.length > 15) {
      throw new Error('There can be no more than 15 cores.');
    }
    
    for (const delta of this.deltas) {
      delta.validate(width, height);
    }
    
    if (this.hasDeltaAngles() && this.deltas.some(d => d.angles === null)) {
      throw new Error('Inconsistent delta angle information. Either all deltas should have angles or none should.');
    }
    
    if (this.deltas.length > 15) {
      throw new Error('There can be no more than 15 deltas.');
    }
  }
  
  private hasCoreAngles(): boolean {
    for (const core of this.cores) {
      if (core.angle === null) {
        return false;
      }
    }
    return true;
  }
  
  private hasDeltaAngles(): boolean {
    for (const delta of this.deltas) {
      if (delta.angles === null) {
        return false;
      }
    }
    return true;
  }
}

