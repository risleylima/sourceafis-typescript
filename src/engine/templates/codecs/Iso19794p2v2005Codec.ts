// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FeatureTemplate } from '../FeatureTemplate';
import { FeatureMinutia } from '../../features/FeatureMinutia';
import { MinutiaType } from '../../features/MinutiaType';
import { DoubleAngle } from '../../primitives/DoubleAngle';
import { FloatAngle } from '../../primitives/FloatAngle';
import { TemplateResolution } from '../TemplateResolution';
import { TemplateCodec, ExceptionHandler } from '../TemplateCodec';

/**
 * Codec para formato ISO/IEC 19794-2:2005
 */
export class Iso19794p2v2005Codec extends TemplateCodec {
  encode(templates: FeatureTemplate[]): Buffer {
    const resolution = Math.round(500 / 2.54);
    const width = templates.reduce((max, t) => Math.max(max, t.size.x), 500);
    const height = templates.reduce((max, t) => Math.max(max, t.size.y), 500);
    
    const buffers: Buffer[] = [];
    
    // Format identifier (4 bytes): 'FMR\0'
    buffers.push(Buffer.from('FMR\0', 'ascii'));
    
    // Version (4 bytes): ' 020' para ISO 2005
    buffers.push(Buffer.from(' 020', 'ascii'));
    
    // Record length
    const lengthBuffer = Buffer.alloc(4);
    buffers.push(lengthBuffer);
    
    // CBEFF
    buffers.push(Buffer.from([0x00, 0x00, 0x00, 0x00]));
    
    // Capture equipment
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
    
    // Number of views
    buffers.push(Buffer.from([templates.length]));
    
    // Reserved
    buffers.push(Buffer.from([0x00]));
    
    // Fingerprints
    for (let i = 0; i < templates.length; i++) {
      buffers.push(this.encodeFingerprint(i, templates[i]));
    }
    
    const result = Buffer.concat(buffers);
    result.writeUInt32BE(result.length, 8);
    
    return result;
  }

  decode(serialized: Buffer, _handler: ExceptionHandler): FeatureTemplate[] {
    let offset = 0;
    
    // Verify format
    const format = serialized.slice(offset, offset + 4).toString('ascii');
    offset += 4;
    if (format !== 'FMR\0') {
      throw new Error('Invalid ISO 19794-2:2005 format');
    }
    
    // Skip version, length, CBEFF, equipment
    offset += 4 + 4 + 4 + 4;
    
    // Image size
    const width = serialized.readUInt16BE(offset);
    offset += 2;
    const height = serialized.readUInt16BE(offset);
    offset += 2;
    
    // Resolution
    const resX = serialized.readUInt16BE(offset);
    offset += 2;
    const resY = serialized.readUInt16BE(offset);
    offset += 2;
    
    const resolution = new TemplateResolution();
    resolution.dpiX = resX * 2.54;
    resolution.dpiY = resY * 2.54;
    
    // View count
    const viewCount = serialized.readUInt8(offset);
    offset += 2; // Count + reserved
    
    const templates: FeatureTemplate[] = [];
    for (let i = 0; i < viewCount; i++) {
      const { template, newOffset } = this.decodeFingerprint(
        serialized,
        offset,
        width,
        height,
        resolution
      );
      templates.push(template);
      offset = newOffset;
    }
    
    return templates;
  }

  private encodeFingerprint(view: number, template: FeatureTemplate): Buffer {
    const buffers: Buffer[] = [];
    
    buffers.push(Buffer.from([view, 0x00, 100]));
    buffers.push(Buffer.from([template.minutiae.length]));
    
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
    offset += 3; // Skip view, impression, quality
    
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
    
    buffer.writeUInt16BE(minutia.position.x, 0);
    buffer.writeUInt16BE(minutia.position.y, 2);
    
    const angle = Math.round(DoubleAngle.complementary(minutia.direction) * DoubleAngle.INV_PI2 * 256) & 0xff;
    buffer.writeUInt8(angle, 4);
    
    const type = minutia.type === MinutiaType.ENDING ? 0x01 : 0x02;
    buffer.writeUInt8((type << 6) | 100, 5);
    
    return buffer;
  }

  private decodeMinutia(
    data: Buffer,
    offset: number,
    resolution: TemplateResolution
  ): { minutia: FeatureMinutia; newOffset: number } {
    const posX = data.readUInt16BE(offset);
    offset += 2;
    const posY = data.readUInt16BE(offset);
    offset += 2;
    
    const angle = data.readUInt8(offset);
    offset += 1;
    
    const typeByte = data.readUInt8(offset);
    offset += 1;
    
    const type = ((typeByte >> 6) & 0x03) === 0x01 ? MinutiaType.ENDING : MinutiaType.BIFURCATION;
    const decodedAngle = FloatAngle.complementary((angle / 256.0) * FloatAngle.PI2);
    
    return {
      minutia: new FeatureMinutia(resolution.decode(posX, posY), decodedAngle, type),
      newOffset: offset
    };
  }
}

