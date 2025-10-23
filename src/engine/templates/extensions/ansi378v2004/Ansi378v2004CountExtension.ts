// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Ansi378v2004CountType } from './Ansi378v2004CountType';
import { Ansi378v2004CountEdge } from './Ansi378v2004CountEdge';
import { Ansi378v2004Extension } from './Ansi378v2004Extension';
import { ExceptionHandler } from '../../TemplateCodec';

/**
 * Ridge count extension (RCOUNTEXT).
 * Baseado em fingerprintio-java/Ansi378v2004CountExtension.java
 * 
 * @see https://templates.machinezoo.com/ansi378-2004#rcountext
 */
export class Ansi378v2004CountExtension {
  static readonly IDENTIFIER = 1;
  
  /**
   * Edge picking method (STARTYPE).
   * Defaults to CUSTOM.
   */
  type: Ansi378v2004CountType = Ansi378v2004CountType.CUSTOM;
  
  /**
   * List of edges (EDGEDEF).
   */
  edges: Ansi378v2004CountEdge[] = [];
  
  constructor() {}
  
  static fromExtension(extensionData: Buffer, handler: ExceptionHandler): Ansi378v2004CountExtension {
    const ext = new Ansi378v2004CountExtension();
    let offset = 0;
    
    // STARTYPE (1 byte)
    const typeCode = extensionData.readUInt8(offset);
    ext.type = typeCode as Ansi378v2004CountType;
    offset += 1;
    
    // EDGEDEF records (3 bytes each)
    const count = Math.floor((extensionData.length - 1) / 3);
    
    if (3 * count !== extensionData.length - 1) {
      // NÃO lançar exceção, apenas reportar ao handler (como no Java)
      handler.handle(new Error('Extra misaligned data at the end of ridge count extension.'));
    }
    
    for (let i = 0; i < count; i++) {
      const { edge, newOffset } = Ansi378v2004CountEdge.read(extensionData, offset);
      ext.edges.push(edge);
      offset = newOffset;
    }
    
    return ext;
  }
  
  toExtension(): Ansi378v2004Extension {
    const extension = new Ansi378v2004Extension();
    extension.type = Ansi378v2004CountExtension.IDENTIFIER;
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

