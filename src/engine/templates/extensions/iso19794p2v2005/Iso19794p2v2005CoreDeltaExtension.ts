// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Iso19794p2v2005Core } from './Iso19794p2v2005Core';
import { Iso19794p2v2005Delta } from './Iso19794p2v2005Delta';
import { Iso19794p2v2005Extension } from './Iso19794p2v2005Extension';
import { ExceptionHandler } from '../../TemplateCodec';

/**
 * Core and delta extension (COREDELTA).
 * Baseado em fingerprintio-java/Iso19794p2v2005CoreDeltaExtension.java
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2005#coredelta
 */
export class Iso19794p2v2005CoreDeltaExtension {
  static readonly IDENTIFIER = 2;
  
  /**
   * List of core points (COREDATA).
   */
  cores: Iso19794p2v2005Core[] = [];
  
  /**
   * List of delta points (DELTADATA).
   */
  deltas: Iso19794p2v2005Delta[] = [];
  
  constructor() {}
  
  static fromExtension(extensionData: Buffer, handler: ExceptionHandler): Iso19794p2v2005CoreDeltaExtension {
    const ext = new Iso19794p2v2005CoreDeltaExtension();
    let offset = 0;
    
    // COREDATA
    const coreCount = extensionData.readUInt8(offset);
    offset += 1;
    
    for (let i = 0; i < coreCount; i++) {
      const { core, newOffset } = Iso19794p2v2005Core.read(extensionData, offset);
      ext.cores.push(core);
      offset = newOffset;
    }
    
    // DELTADATA
    const deltaCount = extensionData.readUInt8(offset);
    offset += 1;
    
    for (let i = 0; i < deltaCount; i++) {
      const { delta, newOffset } = Iso19794p2v2005Delta.read(extensionData, offset);
      ext.deltas.push(delta);
      offset = newOffset;
    }
    
    if (offset !== extensionData.length) {
      handler.handle(new Error('Extra data at the end of core/delta extension.'));
    }
    
    return ext;
  }
  
  toExtension(): Iso19794p2v2005Extension {
    const extension = new Iso19794p2v2005Extension();
    extension.type = Iso19794p2v2005CoreDeltaExtension.IDENTIFIER;
    extension.data = this.toByteArray();
    return extension;
  }
  
  toByteArray(): Buffer {
    const buffers: Buffer[] = [];
    
    // CORECOUNT (1 byte)
    buffers.push(Buffer.from([this.cores.length]));
    
    for (const core of this.cores) {
      buffers.push(core.write());
    }
    
    // DELTACOUNT (1 byte)
    buffers.push(Buffer.from([this.deltas.length]));
    
    for (const delta of this.deltas) {
      buffers.push(delta.write());
    }
    
    return Buffer.concat(buffers);
  }
  
  measure(): number {
    let length = 4 + 2; // Extension header + coreCount + deltaCount
    
    for (const core of this.cores) {
      length += core.measure();
    }
    
    for (const delta of this.deltas) {
      length += delta.measure();
    }
    
    return length;
  }
  
  validate(width: number, height: number): void {
    for (const core of this.cores) {
      core.validate(width, height);
    }
    
    if (this.cores.length > 15) {
      throw new Error('There can be no more than 15 cores.');
    }
    
    for (const delta of this.deltas) {
      delta.validate(width, height);
    }
    
    if (this.deltas.length > 15) {
      throw new Error('There can be no more than 15 deltas.');
    }
  }
}

