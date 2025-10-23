// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Iso19794p2v2011CountType } from './Iso19794p2v2011CountType';
import { Iso19794p2v2011CountEdge } from './Iso19794p2v2011CountEdge';
import { Iso19794p2v2011Extension } from './Iso19794p2v2011Extension';

/**
 * Ridge count extension (RCOUNTEXT).
 * Baseado em fingerprintio-java/Iso19794p2v2011CountExtension.java
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2011#rcountext
 */
export class Iso19794p2v2011CountExtension {
  static readonly IDENTIFIER = 1;
  
  /**
   * Edge picking method (STARTYPE).
   * Defaults to CUSTOM.
   */
  type: Iso19794p2v2011CountType = Iso19794p2v2011CountType.CUSTOM;
  
  /**
   * List of edges (EDGEDEF).
   */
  edges: Iso19794p2v2011CountEdge[] = [];
  
  constructor() {}
  
  static fromExtension(extensionData: Buffer): Iso19794p2v2011CountExtension {
    const ext = new Iso19794p2v2011CountExtension();
    let offset = 0;
    
    // STARTYPE (1 byte)
    const typeCode = extensionData.readUInt8(offset);
    ext.type = typeCode as Iso19794p2v2011CountType;
    offset += 1;
    
    // EDGEDEF records (3 bytes each)
    const count = Math.floor((extensionData.length - 1) / 3);
    
    if (3 * count !== extensionData.length - 1) {
      throw new Error('Extra misaligned data at the end of ridge count extension.');
    }
    
    for (let i = 0; i < count; i++) {
      const { edge, newOffset } = Iso19794p2v2011CountEdge.read(extensionData, offset);
      ext.edges.push(edge);
      offset = newOffset;
    }
    
    return ext;
  }
  
  toExtension(): Iso19794p2v2011Extension {
    const extension = new Iso19794p2v2011Extension();
    extension.type = Iso19794p2v2011CountExtension.IDENTIFIER;
    extension.data = this.toByteArray();
    return extension;
  }
  
  toByteArray(): Buffer {
    const buffers: Buffer[] = [];
    
    // STARTYPE (1 byte)
    buffers.push(Buffer.from([this.type]));
    
    // EDGEDEF records
    for (const edge of this.edges) {
      buffers.push(edge.write());
    }
    
    return Buffer.concat(buffers);
  }
  
  measure(): number {
    return 4 + 1 + 3 * this.edges.length;
  }
  
  validate(minutiaCount: number): void {
    if (this.type === null || this.type === undefined) {
      throw new Error('Edge picking method must be non-null.');
    }
    
    for (const edge of this.edges) {
      edge.validate(minutiaCount);
    }
    
    if (this.measure() > 0xFFFF) {
      throw new Error('Ridge count extension size must be an unsigned 16-bit number.');
    }
  }
}

