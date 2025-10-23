// Part of SourceAFIS for TypeScript: https://sourceafis.machinezoo.com
// Equivalente ao ImageIODecoder.java, mas usando sharp ao invés de ImageIO

import { ImageDecoder } from './ImageDecoder';
import { DecodedImage } from './DecodedImage';

/**
 * Decoder de imagens usando sharp (equivalente ao ImageIO do Java).
 * Suporta PNG, JPEG, BMP, TIFF, WebP, e muitos outros formatos.
 */
export class SharpImageDecoder extends ImageDecoder {
  available(): boolean {
    try {
      require.resolve('sharp');
      return true;
    } catch {
      return false;
    }
  }
  
  name(): string {
    return 'Sharp';
  }
  
  decode(image: Buffer): DecodedImage {
    try {
      const sharp = require('sharp');
      const deasync = require('deasync');
      
      let result: DecodedImage | null = null;
      let error: any = null;
      let done = false;
      
      // Decodifica imagem para raw RGBA usando sharp
      const sharpInstance = sharp(image);
      
      Promise.all([
        sharpInstance.metadata(),
        sharpInstance.ensureAlpha().raw().toBuffer()
      ])
        .then(([metadata, buffer]) => {
          const width = metadata.width!;
          const height = metadata.height!;
          
          // Converte RGBA (4 bytes por pixel) para ARGB (int32)
          // Buffer vem como: R, G, B, A, R, G, B, A, ...
          // Precisamos: ARGB como int32 (0xAARRGGBB)
          const pixels = new Int32Array(width * height);
          
          for (let i = 0; i < width * height; i++) {
            const offset = i * 4;
            const r = buffer[offset];
            const g = buffer[offset + 1];
            const b = buffer[offset + 2];
            const a = buffer[offset + 3];
            
            // Combina ARGB em um int32 (formato Java BufferedImage.TYPE_INT_ARGB)
            pixels[i] = (a << 24) | (r << 16) | (g << 8) | b;
          }
          
          result = new DecodedImage(width, height, pixels);
          done = true;
        })
        .catch((err) => {
          error = err;
          done = true;
        });
      
      // Espera síncrona (equivalente ao bloqueio do ImageIO.read() no Java)
      while (!done) {
        deasync.runLoopOnce();
      }
      
      if (error) {
        throw new Error(`Unsupported image format: ${error.message}`);
      }
      
      if (!result) {
        throw new Error('Unsupported image format.');
      }
      
      return result;
    } catch (error: any) {
      throw new Error(`Failed to decode image with Sharp: ${error.message}`);
    }
  }
}

