// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Delta point (DELTADEF).
 * Baseado em fingerprintio-java/Iso19794p2v2005Delta.java
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2005#deltadef
 */
export class Iso19794p2v2005Delta {
  /**
   * Delta X position (DELTAX).
   */
  positionX: number = 0;
  
  /**
   * Delta Y position (DELTAY).
   */
  positionY: number = 0;
  
  /**
   * List of delta angles (DELTAANGLE).
   * This field is either null or it is an array of exactly three angles.
   */
  angles: number[] | null = null;
  
  constructor() {}
  
  static read(data: Buffer, offset: number): { delta: Iso19794p2v2005Delta; newOffset: number } {
    const delta = new Iso19794p2v2005Delta();
    
    // DELTAX (16 bits, bit 14 = hasAngles flag)
    delta.positionX = data.readUInt16BE(offset);
    const hasAngles = (delta.positionX & 0x4000) !== 0;
    delta.positionX &= 0xFFFF - 0x4000;  // Remove angles flag bit
    offset += 2;
    
    // DELTAY (16 bits)
    delta.positionY = data.readUInt16BE(offset);
    offset += 2;
    
    // DELTAANGLE (3 bytes, optional)
    if (hasAngles) {
      delta.angles = [0, 0, 0];
      for (let i = 0; i < 3; i++) {
        delta.angles[i] = data.readUInt8(offset);
        offset += 1;
      }
    }
    
    return { delta, newOffset: offset };
  }
  
  write(): Buffer {
    const buffers: Buffer[] = [];
    
    // DELTAX (16 bits, bit 14 = hasAngles flag)
    const posXBuffer = Buffer.alloc(2);
    posXBuffer.writeUInt16BE((this.angles !== null ? 0x4000 : 0) | this.positionX, 0);
    buffers.push(posXBuffer);
    
    // DELTAY (16 bits)
    const posYBuffer = Buffer.alloc(2);
    posYBuffer.writeUInt16BE(this.positionY, 0);
    buffers.push(posYBuffer);
    
    // DELTAANGLE (3 bytes, optional)
    if (this.angles !== null) {
      for (let i = 0; i < 3; i++) {
        buffers.push(Buffer.from([this.angles[i]]));
      }
    }
    
    return Buffer.concat(buffers);
  }
  
  measure(): number {
    return this.angles !== null ? 7 : 4;
  }
  
  validate(width: number, height: number): void {
    if (this.positionX < 0 || this.positionX >= width || this.positionX > 0x3FFF) {
      throw new Error('Delta X position must be an unsigned 14-bit number less than image width.');
    }
    if (this.positionY < 0 || this.positionY >= height || this.positionY > 0x3FFF) {
      throw new Error('Delta Y position must be an unsigned 14-bit number less than image height.');
    }
    if (this.angles !== null) {
      if (this.angles.length !== 3) {
        throw new Error('Delta must have exactly 3 angles.');
      }
      for (let i = 0; i < 3; i++) {
        if (this.angles[i] < 0 || this.angles[i] > 255) {
          throw new Error('Delta angle must be an unsigned 8-bit number.');
        }
      }
    }
  }
}

