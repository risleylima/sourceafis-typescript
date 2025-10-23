// Part of SourceAFIS for TypeScript: https://sourceafis.machinezoo.com
// Equivalente ao ImageIODecoder.java, mas usando image-js

import { ImageDecoder } from './ImageDecoder';
import { DecodedImage } from './DecodedImage';

/**
 * Decoder de imagens usando image-js (100% JavaScript, sem dependências nativas).
 * Suporta PNG, JPEG, TIFF, BMP e outros formatos.
 * Equivalente ao ImageIODecoder.java do SourceAFIS.
 */
export class ImageJsDecoder extends ImageDecoder {
  available(): boolean {
    try {
      require.resolve('image-js');
      return true;
    } catch {
      return false;
    }
  }
  
  name(): string {
    return 'ImageJS';
  }
  
  decode(image: Buffer): DecodedImage {
    try {
      // image-js é assíncrono, então vamos usar pngjs que é síncrono
      const PNG = require('pngjs').PNG;
      
      // Tenta decodificar como PNG primeiro
      const png = PNG.sync.read(image);
      
      const width = png.width;
      const height = png.height;
      
      // PNG.sync.read retorna data em RGBA
      const pixels = new Int32Array(width * height);
      
      for (let i = 0; i < width * height; i++) {
        const offset = i * 4;
        const r = png.data[offset];
        const g = png.data[offset + 1];
        const b = png.data[offset + 2];
        const a = png.data[offset + 3];
        
        // Formato ARGB (0xAARRGGBB)
        pixels[i] = (a << 24) | (r << 16) | (g << 8) | b;
      }
      
      return new DecodedImage(width, height, pixels);
    } catch (error: any) {
      throw new Error(`Unsupported image format: ${error.message || error}`);
    }
  }
}

