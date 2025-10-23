// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FeatureTemplate } from '../FeatureTemplate';
import { FeatureMinutia } from '../../features/FeatureMinutia';
import { MinutiaType } from '../../features/MinutiaType';
import { DoubleAngle } from '../../primitives/DoubleAngle';
import { FloatAngle } from '../../primitives/FloatAngle';
import { TemplateResolution } from '../TemplateResolution';
import { TemplateCodec, ExceptionHandler } from '../TemplateCodec';

/**
 * Codec para formato ISO/IEC 19794-2:2011
 */
export class Iso19794p2v2011Codec extends TemplateCodec {
  encode(templates: FeatureTemplate[]): Buffer {
    const buffers: Buffer[] = [];
    
    // Magic + Version
    buffers.push(Buffer.from('FMR\0', 'ascii'));
    buffers.push(Buffer.from(' 040', 'ascii')); // Version 040 para 2011
    
    const lengthBuffer = Buffer.alloc(4);
    buffers.push(lengthBuffer);
    
    buffers.push(Buffer.from([0x00, 0x00, 0x00, 0x00])); // CBEFF
    buffers.push(Buffer.from([0x00, 0x00])); // Equipment
    buffers.push(Buffer.from([templates.length, 0x00])); // Views
    
    for (let i = 0; i < templates.length; i++) {
      buffers.push(this.encodeFingerprint(i, templates[i]));
    }
    
    const result = Buffer.concat(buffers);
    result.writeUInt32BE(result.length, 8);
    
    return result;
  }

  decode(serialized: Buffer, _handler: ExceptionHandler): FeatureTemplate[] {
    let offset = 0;
    
    // Skip magic, version, length, CBEFF, equipment
    offset += 4 + 4 + 4 + 4 + 2;
    
    // View count
    const viewCount = serialized.readUInt8(offset);
    offset += 1;
    
    // Reserved
    offset += 1;
    
    const templates: FeatureTemplate[] = [];
    for (let i = 0; i < viewCount; i++) {
      const { template, newOffset } = this.decodeFingerprint(serialized, offset);
      templates.push(template);
      offset = newOffset;
    }
    
    return templates;
  }

  private encodeFingerprint(view: number, template: FeatureTemplate): Buffer {
    const resolution = Math.round(500 / 2.54);
    const buffers: Buffer[] = [];
    
    buffers.push(Buffer.from([view, 0x00, 0x00, 100]));
    
    const sizeBuffer = Buffer.alloc(4);
    sizeBuffer.writeUInt16BE(template.size.x, 0);
    sizeBuffer.writeUInt16BE(template.size.y, 2);
    buffers.push(sizeBuffer);
    
    const resBuffer = Buffer.alloc(4);
    resBuffer.writeUInt16BE(resolution, 0);
    resBuffer.writeUInt16BE(resolution, 2);
    buffers.push(resBuffer);
    
    // Ending type: 0x01 = Ridge skeleton endpoint
    buffers.push(Buffer.from([0x01]));
    
    buffers.push(Buffer.from([template.minutiae.length, 0x00]));
    
    for (const minutia of template.minutiae) {
      buffers.push(this.encodeMinutia(minutia));
    }
    
    return Buffer.concat(buffers);
  }

  private decodeFingerprint(
    data: Buffer,
    offset: number
  ): { template: FeatureTemplate; newOffset: number } {
    offset += 4; // Skip header
    
    const width = data.readUInt16BE(offset);
    offset += 2;
    const height = data.readUInt16BE(offset);
    offset += 2;
    
    const resX = data.readUInt16BE(offset);
    offset += 2;
    const resY = data.readUInt16BE(offset);
    offset += 2;
    
    const resolution = new TemplateResolution();
    resolution.dpiX = resX * 2.54;
    resolution.dpiY = resY * 2.54;
    
    offset += 1; // Skip ending type
    
    const minutiaeCount = data.readUInt8(offset);
    offset += 2;
    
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

