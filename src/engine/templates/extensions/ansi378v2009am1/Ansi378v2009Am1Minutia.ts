// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Ansi378v2009Am1MinutiaType } from './Ansi378v2009Am1MinutiaType';
import { ExceptionHandler } from '../../TemplateCodec';

/**
 * Minutia (MINUTIA).
 * Baseado em fingerprintio-java/Ansi378v2009Am1Minutia.java
 * 
 * @see https://templates.machinezoo.com/ansi378-2009Am1#minutia
 */
export class Ansi378v2009Am1Minutia {
  /**
   * Minutia type (MINTYPE).
   * Defaults to EITHER.
   */
  type: Ansi378v2009Am1MinutiaType = Ansi378v2009Am1MinutiaType.EITHER;
  
  /**
   * Minutia X position (MINX).
   */
  positionX: number = 0;
  
  /**
   * Minutia Y position (MINY).
   */
  positionY: number = 0;
  
  /**
   * Minutia angle (MINANGLE).
   */
  angle: number = 0;
  
  /**
   * Minutia quality (MINQUALITY).
   * Defaults to 254.
   */
  quality: number = 254;
  
  constructor() {}
  
  static read(data: Buffer, offset: number, _handler: ExceptionHandler): { minutia: Ansi378v2009Am1Minutia; newOffset: number } {
    const minutia = new Ansi378v2009Am1Minutia();
    
    // MINX (14 bits) + MINTYPE (2 bits)
    const posXByte = data.readUInt16BE(offset);
    minutia.type = (posXByte >> 14) as Ansi378v2009Am1MinutiaType;
    minutia.positionX = posXByte & 0x3FFF;
    offset += 2;
    
    // MINY (16 bits, only 14 bits used)
    minutia.positionY = data.readUInt16BE(offset);
    offset += 2;
    
    // MINANGLE (8 bits)
    minutia.angle = data.readUInt8(offset);
    offset += 1;
    
    // MINQUALITY (8 bits)
    minutia.quality = data.readUInt8(offset);
    offset += 1;
    
    return { minutia, newOffset: offset };
  }
  
  write(): Buffer {
    const buffer = Buffer.alloc(6);
    
    // MINX (14 bits) + MINTYPE (2 bits)
    buffer.writeUInt16BE((this.type << 14) | this.positionX, 0);
    
    // MINY (16 bits)
    buffer.writeUInt16BE(this.positionY, 2);
    
    // MINANGLE (8 bits)
    buffer.writeUInt8(this.angle, 4);
    
    // MINQUALITY (8 bits)
    buffer.writeUInt8(this.quality, 5);
    
    return buffer;
  }
  
  validate(width: number, height: number): void {
    if (this.type === null || this.type === undefined) {
      throw new Error('Minutia type must be non-null.');
    }
    
    if (this.positionX < 0 || this.positionX >= width || this.positionX > 0x3FFF) {
      throw new Error('Minutia X position must be an unsigned 14-bit number less than image width.');
    }
    
    if (this.positionY < 0 || this.positionY >= height || this.positionY > 0x3FFF) {
      throw new Error('Minutia Y position must be an unsigned 14-bit number less than image height.');
    }
    
    if (this.angle < 0 || this.angle > 179) {
      throw new Error('Minutia angle must be in range 0 through 179.');
    }
    
    // Quality can be 0-100, 254 (failed), or 255 (not available)
    if (!((this.quality >= 0 && this.quality <= 100) || this.quality === 254 || this.quality === 255)) {
      throw new Error('Minutia quality must be in range 0 through 100 or one of the special values 254 and 255.');
    }
  }
}

