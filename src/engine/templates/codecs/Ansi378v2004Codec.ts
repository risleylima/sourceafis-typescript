// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FeatureTemplate } from '../FeatureTemplate';
import { FeatureMinutia } from '../../features/FeatureMinutia';
import { MinutiaType } from '../../features/MinutiaType';
import { DoubleAngle } from '../../primitives/DoubleAngle';
import { FloatAngle } from '../../primitives/FloatAngle';
import { TemplateResolution } from '../TemplateResolution';
import { TemplateCodec, ExceptionHandler } from '../TemplateCodec';

/**
 * Codec para formato ANSI INCITS 378-2004
 * Implementação completa do formato binário
 */
export class Ansi378v2004Codec extends TemplateCodec {
  encode(templates: FeatureTemplate[]): Buffer {
    const resolution = Math.round(500 / 2.54); // ~197 DPI
    const width = templates.reduce((max, t) => Math.max(max, t.size.x), 500);
    const height = templates.reduce((max, t) => Math.max(max, t.size.y), 500);
    
    // ANSI 378-2004 structure
    const buffers: Buffer[] = [];
    
    // Header - ANSI 378-2004 structure
    buffers.push(Buffer.from('FMR\0', 'ascii')); // MAGIC: Format identifier (4 bytes)
    buffers.push(Buffer.from(' 20\0', 'ascii')); // VERSION: " 20\0" = ANSI 378-2004 (note the space before "20")
    
    // Record length (calculated later)
    const lengthPlaceholder = Buffer.alloc(4);
    buffers.push(lengthPlaceholder);
    
    // CBEFF product ID (2 bytes vendor + 2 bytes product)
    buffers.push(Buffer.from([0x00, 0x00, 0x00, 0x00]));
    
    // Scanner ID + compliance (4 bytes: 4 bits DEVSTAMP + 12 bits DEVID)
    buffers.push(Buffer.from([0x00, 0x00, 0x00, 0x00]));
    
    // Image size
    const sizeBuffer = Buffer.alloc(4);
    sizeBuffer.writeUInt16BE(width, 0);
    sizeBuffer.writeUInt16BE(height, 2);
    buffers.push(sizeBuffer);
    
    // Resolution
    const resBuffer = Buffer.alloc(4);
    resBuffer.writeUInt16BE(resolution, 0);
    resBuffer.writeUInt16BE(resolution, 2);
    buffers.push(resBuffer);
    
    // Number of finger views
    buffers.push(Buffer.from([templates.length]));
    
    // Reserved byte
    buffers.push(Buffer.from([0x00]));
    
    // Encode each fingerprint
    for (let i = 0; i < templates.length; i++) {
      buffers.push(this.encodeFingerprint(i, templates[i]));
    }
    
    // Combine all buffers
    const result = Buffer.concat(buffers);
    
    // Write total length
    result.writeUInt32BE(result.length, 8);
    
    return result;
  }

  decode(serialized: Buffer, _handler: ExceptionHandler): FeatureTemplate[] {
    let offset = 0;
    
    // Verify format identifier
    const format = serialized.slice(offset, offset + 4).toString('ascii');
    offset += 4;
    if (format !== 'FMR\0') {
      throw new Error('Invalid ANSI 378-2004 format');
    }
    
    // Version
    offset += 4;
    
    // Record length (unused, just skip)
    offset += 4;
    
    // Skip CBEFF, scanner ID, compliance
    offset += 8;
    
    // Image size
    const width = serialized.readUInt16BE(offset);
    offset += 2;
    const height = serialized.readUInt16BE(offset);
    offset += 2;
    
    // Resolution
    const resolutionX = serialized.readUInt16BE(offset);
    offset += 2;
    const resolutionY = serialized.readUInt16BE(offset);
    offset += 2;
    
    const resolution = new TemplateResolution();
    resolution.dpiX = resolutionX * 2.54;
    resolution.dpiY = resolutionY * 2.54;
    
    // Number of views
    const viewCount = serialized.readUInt8(offset);
    offset += 1;
    
    // Reserved
    offset += 1;
    
    // Decode fingerprints
    const templates: FeatureTemplate[] = [];
    for (let i = 0; i < viewCount; i++) {
      const { template: fp, newOffset } = this.decodeFingerprint(
        serialized,
        offset,
        width,
        height,
        resolution
      );
      templates.push(fp);
      offset = newOffset;
    }
    
    return templates;
  }

  private encodeFingerprint(viewOffset: number, template: FeatureTemplate): Buffer {
    const buffers: Buffer[] = [];
    
    // Finger position (1 byte)
    buffers.push(Buffer.from([viewOffset]));
    
    // View number (4 bits) + impression type (4 bits)
    buffers.push(Buffer.from([0x00]));
    
    // Finger quality (1 byte)
    buffers.push(Buffer.from([100]));
    
    // Number of minutiae (1 byte)
    buffers.push(Buffer.from([template.minutiae.length]));
    
    // Encode each minutia
    for (const minutia of template.minutiae) {
      buffers.push(this.encodeMinutia(minutia));
    }
    
    return Buffer.concat(buffers);
  }

  private decodeFingerprint(
    data: Buffer,
    offset: number,
    width: number,
    height: number,
    resolution: TemplateResolution
  ): { template: FeatureTemplate; newOffset: number } {
    // Finger position
    offset += 1;
    
    // View + impression
    offset += 1;
    
    // Quality
    offset += 1;
    
    // Minutiae count
    const minutiaeCount = data.readUInt8(offset);
    offset += 1;
    
    const minutiae: FeatureMinutia[] = [];
    for (let i = 0; i < minutiaeCount; i++) {
      const { minutia, newOffset } = this.decodeMinutia(data, offset, resolution);
      minutiae.push(minutia);
      offset = newOffset;
    }
    
    return {
      template: new FeatureTemplate(resolution.decode(width, height), minutiae),
      newOffset: offset
    };
  }

  private encodeMinutia(minutia: FeatureMinutia): Buffer {
    const buffer = Buffer.alloc(6);
    
    // ANSI 378-2004 minutia structure (confirmed from fingerprintio-java source):
    // Byte 0-1: (type << 14) | positionX - Type in top 2 bits, X in bottom 14 bits
    // Byte 2-3: positionY - Full 16-bit value (only 14 bits used)
    // Byte 4: angle - 8-bit value (0-179)
    // Byte 5: quality - 8-bit value (0-100)
    
    // Position X (14 bits) + Type (2 bits) - Type in MSB
    const type = minutia.type === MinutiaType.ENDING ? 0x01 : 0x02;
    const posX = minutia.position.x & 0x3FFF; // 14 bits
    buffer.writeUInt16BE((type << 14) | posX, 0);
    
    // Position Y (16 bits, only 14 bits significant)
    const posY = minutia.position.y & 0x3FFF; // 14 bits
    buffer.writeUInt16BE(posY, 2);
    
    // Angle (1 byte, 0-179)
    const angle = this.encodeAngle(minutia.direction);
    buffer.writeUInt8(angle, 4);
    
    // Quality (1 byte)
    buffer.writeUInt8(100, 5);
    
    return buffer;
  }

  private decodeMinutia(
    data: Buffer,
    offset: number,
    resolution: TemplateResolution
  ): { minutia: FeatureMinutia; newOffset: number } {
    // ANSI 378-2004 minutia structure (confirmed from fingerprintio-java source):
    // Byte 0-1: (type << 14) | positionX - Type in top 2 bits, X in bottom 14 bits
    // Byte 2-3: positionY - Full 16-bit value (only 14 bits used)
    // Byte 4: angle - 8-bit value (0-179)
    // Byte 5: quality - 8-bit value (0-100)
    
    // Position X (14 bits) + Type (2 bits)
    const posXByte = data.readUInt16BE(offset);
    const type = posXByte >> 14; // Top 2 bits
    const posX = posXByte & 0x3FFF; // Bottom 14 bits
    offset += 2;
    
    // Position Y (16 bits, only 14 bits significant)
    const posY = data.readUInt16BE(offset) & 0x3FFF; // 14 bits
    offset += 2;
    
    // Angle (1 byte)
    const angle = data.readUInt8(offset);
    offset += 1;
    
    // Quality (1 byte)
    offset += 1; // Skip quality field
    
    const minutiaType = type === 0x01 ? MinutiaType.ENDING : MinutiaType.BIFURCATION;
    
    return {
      minutia: new FeatureMinutia(
        resolution.decode(posX, posY),
        this.decodeAngle(angle),
        minutiaType
      ),
      newOffset: offset
    };
  }

  private encodeAngle(angle: number): number {
    return Math.ceil(DoubleAngle.complementary(angle) * DoubleAngle.INV_PI2 * 360 / 2) % 180;
  }

  private decodeAngle(ioangle: number): number {
    return FloatAngle.complementary(((2 * ioangle - 1 + 360) % 360) / 360.0 * FloatAngle.PI2);
  }
}

