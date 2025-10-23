// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Edge between minutiae (EDGEDEF).
 * Baseado em fingerprintio-java/Ansi378v2009Am1CountEdge.java
 * 
 * @see https://templates.machinezoo.com/ansi378-2009Am1#edgedef
 */
export class Ansi378v2009Am1CountEdge {
  /**
   * Starting minutia of the edge (EDGEFROM).
   */
  from: number = 0;
  
  /**
   * Ending minutia of the edge (EDGETO).
   */
  to: number = 0;
  
  /**
   * Number of ridges the edge crosses (RIDGECOUNT).
   */
  count: number = 0;
  
  constructor() {}
  
  static read(data: Buffer, offset: number): { edge: Ansi378v2009Am1CountEdge; newOffset: number } {
    const edge = new Ansi378v2009Am1CountEdge();
    
    edge.from = data.readUInt8(offset);
    offset += 1;
    
    edge.to = data.readUInt8(offset);
    offset += 1;
    
    edge.count = data.readUInt8(offset);
    offset += 1;
    
    return { edge, newOffset: offset };
  }
  
  write(): Buffer {
    const buffer = Buffer.alloc(3);
    buffer.writeUInt8(this.from, 0);
    buffer.writeUInt8(this.to, 1);
    buffer.writeUInt8(this.count, 2);
    return buffer;
  }
  
  validate(minutiaCount: number): void {
    if (this.from < 0 || this.from >= minutiaCount) {
      throw new Error('Start of ridge count edge must be a valid minutia offset.');
    }
    if (this.to < 0 || this.to >= minutiaCount) {
      throw new Error('End of ridge count edge must be a valid minutia offset.');
    }
    if (this.count < 0 || this.count > 255) {
      throw new Error('Ridge count must be an unsigned 8-bit number.');
    }
  }
}

