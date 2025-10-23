// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Iso19794p2v2005CountType } from './Iso19794p2v2005CountType';
import { Iso19794p2v2005CountEdge } from './Iso19794p2v2005CountEdge';
import { Iso19794p2v2005Extension } from './Iso19794p2v2005Extension';
import { ExceptionHandler } from '../../TemplateCodec';

/**
 * Ridge count extension (RCOUNTEXT).
 * Baseado em fingerprintio-java/Iso19794p2v2005CountExtension.java
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2005#rcountext
 */
export class Iso19794p2v2005CountExtension {
  static readonly IDENTIFIER = 1;
  
  /**
   * Edge picking method (STARTYPE).
   * Defaults to CUSTOM.
   */
  type: Iso19794p2v2005CountType = Iso19794p2v2005CountType.CUSTOM;
  
  /**
   * List of edges (EDGEDEF).
   */
  edges: Iso19794p2v2005CountEdge[] = [];
  
  constructor() {}
  
  static fromExtension(extensionData: Buffer, handler: ExceptionHandler): Iso19794p2v2005CountExtension {
    const ext = new Iso19794p2v2005CountExtension();
    let offset = 0;
    
    // STARTYPE (1 byte)
    const typeCode = extensionData.readUInt8(offset);
    ext.type = typeCode as Iso19794p2v2005CountType;
    offset += 1;
    
    // EDGEDEF records (3 bytes each)
    const count = Math.floor((extensionData.length - 1) / 3);
    
    if (3 * count !== extensionData.length - 1) {
      handler.handle(new Error('Extra misaligned data at the end of ridge count extension.'));
    }
    
    for (let i = 0; i < count; i++) {
      const { edge, newOffset } = Iso19794p2v2005CountEdge.read(extensionData, offset);
      ext.edges.push(edge);
      offset = newOffset;
    }
    
    return ext;
  }
  
  toExtension(): Iso19794p2v2005Extension {
    const extension = new Iso19794p2v2005Extension();
    extension.type = Iso19794p2v2005CountExtension.IDENTIFIER;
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

