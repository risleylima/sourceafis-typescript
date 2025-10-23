// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Extension data block (EXTENSION).
 * Baseado em fingerprintio-java/Iso19794p2v2005Extension.java
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2005#extension
 */
export class Iso19794p2v2005Extension {
  /**
   * Extension type (EXTTYPE).
   */
  type: number = 0;
  
  /**
   * Extension data (EXTDATA).
   */
  data: Buffer = Buffer.alloc(0);
  
  constructor() {}
  
  static read(data: Buffer, offset: number): { extension: Iso19794p2v2005Extension; newOffset: number } {
    const extension = new Iso19794p2v2005Extension();
    
    // EXTTYPE (2 bytes)
    extension.type = data.readUInt16BE(offset);
    offset += 2;
    
    // EXTLEN (2 bytes) - length of EXTDATA only
    const length = data.readUInt16BE(offset);
    offset += 2;
    
    // EXTDATA (length bytes)
    extension.data = data.slice(offset, offset + length);
    offset += length;
    
    return { extension, newOffset: offset };
  }
  
  write(): Buffer {
    const buffers: Buffer[] = [];
    
    // EXTTYPE (2 bytes)
    const typeBuffer = Buffer.alloc(2);
    typeBuffer.writeUInt16BE(this.type, 0);
    buffers.push(typeBuffer);
    
    // EXTLEN (2 bytes) - length of EXTDATA only
    const lengthBuffer = Buffer.alloc(2);
    lengthBuffer.writeUInt16BE(this.data.length, 0);
    buffers.push(lengthBuffer);
    
    // EXTDATA
    buffers.push(this.data);
    
    return Buffer.concat(buffers);
  }
  
  measure(): number {
    return this.data.length + 4;
  }
  
  validate(): void {
    if (this.type === 0 || this.type > 0xFFFF) {
      throw new Error('Extension type must be a non-zero unsigned 16-bit number.');
    }
    
    if ((this.type & 0xFF) === 0) {
      throw new Error('Extension type must not be in reserved range.');
    }
    
    if ((this.type >> 8) === 0) {
      if ((this.type & 0xFF) > 2) {
        throw new Error('Extension type must not be in reserved range.');
      }
    }
    
    if (!this.data) {
      throw new Error('Extension data must be non-null.');
    }
    
    if (this.data.length < 0 || this.data.length > 0xFFFF) {
      throw new Error('Extension length must be an unsigned 16-bit number.');
    }
  }
}

