// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Core point (COREDEF).
 * Baseado em fingerprintio-java/Ansi378v2009Am1Core.java
 * 
 * @see https://templates.machinezoo.com/ansi378-2009Am1#coredef
 */
export class Ansi378v2009Am1Core {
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
  
  static read(data: Buffer, offset: number, hasAngle: boolean): { core: Ansi378v2009Am1Core; newOffset: number } {
    const core = new Ansi378v2009Am1Core();
    
    core.positionX = data.readUInt16BE(offset);
    offset += 2;
    
    core.positionY = data.readUInt16BE(offset);
    offset += 2;
    
    if (hasAngle) {
      core.angle = data.readUInt8(offset);
      offset += 1;
    }
    
    return { core, newOffset: offset };
  }
  
  write(): Buffer {
    const buffers: Buffer[] = [];
    
    const posBuffer = Buffer.alloc(4);
    posBuffer.writeUInt16BE(this.positionX, 0);
    posBuffer.writeUInt16BE(this.positionY, 2);
    buffers.push(posBuffer);
    
    if (this.angle !== null) {
      buffers.push(Buffer.from([this.angle]));
    }
    
    return Buffer.concat(buffers);
  }
  
  validate(width: number, height: number): void {
    if (this.positionX < 0 || this.positionX >= width || this.positionX > 0x3FFF) {
      throw new Error('Core X position must be an unsigned 14-bit number less than image width.');
    }
    if (this.positionY < 0 || this.positionY >= height || this.positionY > 0x3FFF) {
      throw new Error('Core Y position must be an unsigned 14-bit number less than image height.');
    }
    if (this.angle !== null && (this.angle < 0 || this.angle > 179)) {
      throw new Error('Core angle must be in range 0 through 179.');
    }
  }
}

