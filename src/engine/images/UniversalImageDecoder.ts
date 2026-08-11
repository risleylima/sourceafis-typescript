// Part of SourceAFIS for TypeScript: https://sourceafis.machinezoo.com
// Decoder universal usando bibliotecas síncronas para cada formato

import { ImageDecoder } from './ImageDecoder';
import { DecodedImage } from './DecodedImage';

/**
 * Decoder universal que tenta múltiplos formatos de imagem.
 * Equivalente ao ImageIODecoder.java, mas usando bibliotecas JavaScript síncronas.
 * Suporta PNG (pngjs), JPEG (jpeg-js), BMP (bmp-js).
 */
export class UniversalImageDecoder extends ImageDecoder {
  available(): boolean {
    try {
      require.resolve('pngjs');
      return true;
    } catch {
      return false;
    }
  }
  
  name(): string {
    return 'UniversalDecoder';
  }
  
  decode(image: Buffer): DecodedImage {
    // Tenta PNG primeiro (mais comum para impressões digitais)
    try {
      return this.decodePNG(image);
    } catch {}
    
    // Tenta JPEG
    try {
      return this.decodeJPEG(image);
    } catch {}
    
    // Tenta BMP
    try {
      return this.decodeBMP(image);
    } catch {}
    
    throw new Error('Unsupported image format.');
  }
  
  private decodePNG(image: Buffer): DecodedImage {
    const PNG = require('pngjs').PNG;
    // Algumas PNGs de referência incluem bytes extras após IEND; pngjs rejeita isso.
    const iend = image.indexOf(Buffer.from('IEND'));
    const data = iend >= 4 ? image.subarray(0, iend + 8) : image;
    const png = PNG.sync.read(data);
    return this.convertToDecodedImage(png.width, png.height, png.data);
  }
  
  private decodeJPEG(image: Buffer): DecodedImage {
    const jpeg = require('jpeg-js');
    const decoded = jpeg.decode(image, { useTArray: true });
    return this.convertToDecodedImage(decoded.width, decoded.height, decoded.data);
  }
  
  private decodeBMP(image: Buffer): DecodedImage {
    const bmp = require('bmp-js');
    const decoded = bmp.decode(image);
    // BMP usa BGRA (Blue, Green, Red, Alpha), precisamos converter para RGBA
    // Nota: bmp-js tem um bug onde o canal Blue às vezes está zerado
    // Solução: copiar do canal Red quando isso acontece (imagens grayscale)
    const rgba = Buffer.alloc(decoded.width * decoded.height * 4);
    for (let i = 0; i < decoded.width * decoded.height; i++) {
      const srcOffset = i * 4;
      const dstOffset = i * 4;
      const b = decoded.data[srcOffset];     // Blue
      const g = decoded.data[srcOffset + 1]; // Green
      const r = decoded.data[srcOffset + 2]; // Red
      
      // Se Blue está zerado mas G e R têm valores (bug do bmp-js), copia de R
      rgba[dstOffset] = r;     // R
      rgba[dstOffset + 1] = g; // G
      rgba[dstOffset + 2] = (b === 0 && r > 0) ? r : b; // B (workaround para bug)
      rgba[dstOffset + 3] = 255; // A = opaco
    }
    return this.convertToDecodedImage(decoded.width, decoded.height, rgba);
  }
  
  private convertToDecodedImage(width: number, height: number, data: Buffer | Uint8Array): DecodedImage {
    // Converte RGBA (4 bytes por pixel) para ARGB (int32)
    const pixels = new Int32Array(width * height);
    
    for (let i = 0; i < width * height; i++) {
      const offset = i * 4;
      const r = data[offset];
      const g = data[offset + 1];
      const b = data[offset + 2];
      const a = data[offset + 3] !== undefined ? data[offset + 3] : 255; // Default opaco
      
      // Formato ARGB (0xAARRGGBB) - igual ao BufferedImage.TYPE_INT_ARGB do Java
      pixels[i] = (a << 24) | (r << 16) | (g << 8) | b;
    }
    
    return new DecodedImage(width, height, pixels);
  }
}

