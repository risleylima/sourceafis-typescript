// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Core point (COREDEF).
 * Baseado em fingerprintio-java/Iso19794p2v2011Core.java
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2011#coredef
 */
export class Iso19794p2v2011Core {
  /**
   * Core X position (COREX).
   */
  positionX: number = 0;
  
  /**
   * Core Y position (COREY).
   */
  positionY: number = 0;
  
  /**
   * Core angle (COREANGLE).
   * This field is null if core angle is not present.
   */
  angle: number | null = null;
  
  constructor() {}
  
  static read(data: Buffer, offset: number): { core: Iso19794p2v2011Core; newOffset: number } {
    const core = new Iso19794p2v2011Core();
    
    // COREX (16 bits, bit 14 = hasAngle flag)
    core.positionX = data.readUInt16BE(offset);
    const hasAngle = (core.positionX & 0x4000) !== 0;
    core.positionX &= 0xFFFF - 0x4000;  // Remove angle flag bit
    offset += 2;
    
    // COREY (16 bits)
    core.positionY = data.readUInt16BE(offset);
    offset += 2;
    
    // COREANGLE (1 byte, optional)
    if (hasAngle) {
      core.angle = data.readUInt8(offset);
      offset += 1;
    }
    
    return { core, newOffset: offset };
  }
  
  write(): Buffer {
    const buffers: Buffer[] = [];
    
    // COREX (16 bits, bit 14 = hasAngle flag)
    const posXBuffer = Buffer.alloc(2);
    posXBuffer.writeUInt16BE((this.angle !== null ? 0x4000 : 0) | this.positionX, 0);
    buffers.push(posXBuffer);
    
    // COREY (16 bits)
    const posYBuffer = Buffer.alloc(2);
    posYBuffer.writeUInt16BE(this.positionY, 0);
    buffers.push(posYBuffer);
    
    // COREANGLE (1 byte, optional)
    if (this.angle !== null) {
      buffers.push(Buffer.from([this.angle]));
    }
    
    return Buffer.concat(buffers);
  }
  
  measure(): number {
    return this.angle !== null ? 5 : 4;
  }
  
  validate(width: number, height: number): void {
    if (this.positionX < 0 || this.positionX >= width || this.positionX > 0x3FFF) {
      throw new Error('Core X position must be an unsigned 14-bit number less than image width.');
    }
    if (this.positionY < 0 || this.positionY >= height || this.positionY > 0x3FFF) {
      throw new Error('Core Y position must be an unsigned 14-bit number less than image height.');
    }
    if (this.angle !== null && (this.angle < 0 || this.angle > 255)) {
      throw new Error('Core angle must be an unsigned 8-bit number.');
    }
  }
}

