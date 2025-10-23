// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { DecodedImage } from './DecodedImage';
import sharp from 'sharp';

/**
 * Decodificador de imagens abstrato
 * Node.js usa Sharp para decodificar imagens (suporta PNG, JPEG, BMP, WSQ, etc.)
 */
export abstract class ImageDecoder {
  abstract available(): boolean;
  abstract name(): string;
  abstract decode(image: Buffer): DecodedImage;

  /**
   * Decodifica imagem usando qualquer decoder disponível
   */
  static async decodeAny(image: Buffer): Promise<DecodedImage> {
    try {
      // Sharp suporta PNG, JPEG, WebP, GIF, SVG, TIFF, e WSQ via plugin
      const sharpImage = sharp(image);
      const { data, info } = await sharpImage.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      
      // Converter RGBA para ARGB
      const width = info.width;
      const height = info.height;
      const pixels = new Array(width * height);
      
      for (let i = 0; i < width * height; i++) {
        const r = data[i * 4];
        const g = data[i * 4 + 1];
        const b = data[i * 4 + 2];
        const a = data[i * 4 + 3];
        
        // ARGB format: alpha (bits 24-31), red (16-23), green (8-15), blue (0-7)
        pixels[i] = (a << 24) | (r << 16) | (g << 8) | b;
      }
      
      return new DecodedImage(width, height, pixels);
    } catch (error) {
      throw new Error(`Unsupported image format: ${error}`);
    }
  }
}

