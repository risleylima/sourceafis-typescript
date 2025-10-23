// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Extension data block (EXTENSION).
 * Baseado em fingerprintio-java/Ansi378v2009Am1Extension.java
 * 
 * @see https://templates.machinezoo.com/ansi378-2009Am1#extension
 */
export class Ansi378v2009Am1Extension {
  /**
   * Extension type (EXTTYPE).
   */
  type: number = 0;
  
  /**
   * Extension data (EXTDATA).
   */
  data: Buffer = Buffer.alloc(0);
  
  constructor() {}
  
  static read(data: Buffer, offset: number): { extension: Ansi378v2009Am1Extension; newOffset: number } {
    const extension = new Ansi378v2009Am1Extension();
    
    // EXTTYPE (2 bytes)
    extension.type = data.readUInt16BE(offset);
    offset += 2;
    
    // EXTLEN (2 bytes) - total length including type and length fields
    const length = data.readUInt16BE(offset);
    offset += 2;
    
    if (length < 4) {
      throw new Error('Extension block must be at least 4 bytes long.');
    }
    
    // EXTDATA (length - 4 bytes)
    const dataLength = length - 4;
    extension.data = data.slice(offset, offset + dataLength);
    offset += dataLength;
    
    return { extension, newOffset: offset };
  }
  
  write(): Buffer {
    const buffers: Buffer[] = [];
    
    // EXTTYPE (2 bytes)
    const typeBuffer = Buffer.alloc(2);
    typeBuffer.writeUInt16BE(this.type, 0);
    buffers.push(typeBuffer);
    
    // EXTLEN (2 bytes)
    const lengthBuffer = Buffer.alloc(2);
    lengthBuffer.writeUInt16BE(this.measure(), 0);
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
    
    // JAVA: if ((type >> 8) == 0) ValidateTemplate.condition((type & 0xff) <= 2, ...)
    // Significa: se byte alto é 0, então byte baixo deve ser <= 2 (0, 1 ou 2 são permitidos)
    // Se > 2 (exemplo: 3, 4, 5...), está no range reservado
    if ((this.type >> 8) === 0 && (this.type & 0xFF) > 2) {
      throw new Error('Extension type must not be in reserved range.');
    }
    
    if (!this.data) {
      throw new Error('Extension data must be non-null.');
    }
    
    if (this.measure() > 0xFFFF) {
      throw new Error('Extension length must be an unsigned 16-bit number.');
    }
  }
}

