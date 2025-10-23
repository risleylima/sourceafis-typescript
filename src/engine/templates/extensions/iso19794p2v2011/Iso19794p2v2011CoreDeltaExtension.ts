// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Iso19794p2v2011Core } from './Iso19794p2v2011Core';
import { Iso19794p2v2011Delta } from './Iso19794p2v2011Delta';
import { Iso19794p2v2011Extension } from './Iso19794p2v2011Extension';

/**
 * Core and delta extension (COREDELTA).
 * Baseado em fingerprintio-java/Iso19794p2v2011CoreDeltaExtension.java
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2011#coredelta
 */
export class Iso19794p2v2011CoreDeltaExtension {
  static readonly IDENTIFIER = 2;
  
  /**
   * List of core points (COREDATA).
   */
  cores: Iso19794p2v2011Core[] = [];
  
  /**
   * List of delta points (DELTADATA).
   */
  deltas: Iso19794p2v2011Delta[] = [];
  
  constructor() {}
  
  static fromExtension(extensionData: Buffer): Iso19794p2v2011CoreDeltaExtension {
    const ext = new Iso19794p2v2011CoreDeltaExtension();
    let offset = 0;
    
    // CORECOUNT (1 byte)
    const coreCount = extensionData.readUInt8(offset);
    offset += 1;
    
    for (let i = 0; i < coreCount; i++) {
      const { core, newOffset } = Iso19794p2v2011Core.read(extensionData, offset);
      ext.cores.push(core);
      offset = newOffset;
    }
    
    // DELTACOUNT (1 byte)
    const deltaCount = extensionData.readUInt8(offset);
    offset += 1;
    
    for (let i = 0; i < deltaCount; i++) {
      const { delta, newOffset } = Iso19794p2v2011Delta.read(extensionData, offset);
      ext.deltas.push(delta);
      offset = newOffset;
    }
    
    if (offset !== extensionData.length) {
      throw new Error('Extra data at the end of core/delta extension.');
    }
    
    return ext;
  }
  
  toExtension(): Iso19794p2v2011Extension {
    const extension = new Iso19794p2v2011Extension();
    extension.type = Iso19794p2v2011CoreDeltaExtension.IDENTIFIER;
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

