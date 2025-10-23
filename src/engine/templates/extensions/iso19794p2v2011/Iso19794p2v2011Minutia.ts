// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Iso19794p2v2011MinutiaType } from './Iso19794p2v2011MinutiaType';
import { ExceptionHandler } from '../../TemplateCodec';

/**
 * Minutia (MINUTIA).
 * Baseado em fingerprintio-java/Iso19794p2v2011Minutia.java
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2011#minutia
 */
export class Iso19794p2v2011Minutia {
  /**
   * Minutia type (MINTYPE).
   * Defaults to OTHER.
   */
  type: Iso19794p2v2011MinutiaType = Iso19794p2v2011MinutiaType.OTHER;
  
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
   * Defaults to 254 (unreported quality).
   */
  quality: number = 254;
  
  constructor() {}
  
  static read(data: Buffer, offset: number, _handler: ExceptionHandler): { minutia: Iso19794p2v2011Minutia; newOffset: number } {
    const minutia = new Iso19794p2v2011Minutia();
    
    // MINX (14 bits) + MINTYPE (2 bits)
    const posXByte = data.readUInt16BE(offset);
    minutia.type = (posXByte >> 14) as Iso19794p2v2011MinutiaType;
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
    
    if (this.angle < 0 || this.angle > 255) {
      throw new Error('Minutia angle must be an unsigned 8-bit number.');
    }
    
    if (!((this.quality >= 0 && this.quality <= 100) || this.quality === 254 || this.quality === 255)) {
      throw new Error('Minutia quality must be in range 0 through 100 or a special value 254 or 255.');
    }
  }
}

