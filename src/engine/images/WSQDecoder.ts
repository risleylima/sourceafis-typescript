// Part of SourceAFIS for TypeScript: https://sourceafis.machinezoo.com
// WSQ decoder — CommonJS port of JNBIS algorithm (via nist-fingerprint / jnbis)
// Original JNBIS: https://github.com/mhshams/jnbis (Apache 2.0)

import { ImageDecoder } from './ImageDecoder';
import { DecodedImage } from './DecodedImage';

/**
 * Decoder WSQ (Wavelet Scalar Quantization).
 * Equivalente ao uso de JNBIS no SourceAFIS Java.
 */
export class WSQDecoder extends ImageDecoder {
  available(): boolean {
    try {
      require.resolve('./wsq/wsq-decoder.cjs');
      return true;
    } catch {
      return false;
    }
  }

  name(): string {
    return 'WSQDecoder';
  }

  decode(image: Buffer): DecodedImage {
    // Magic: WSQ files typically start with SOI marker 0xFF 0xA0
    if (image.length < 2 || image[0] !== 0xff || image[1] !== 0xa0) {
      throw new Error('Not a WSQ image.');
    }

    const { decodeWsq } = require('./wsq/wsq-decoder.cjs') as {
      decodeWsq: (data: Buffer | Uint8Array) => {
        width: number;
        height: number;
        pixels: Uint8Array;
      };
    };

    const decoded = decodeWsq(image);
    const { width, height, pixels: gray } = decoded;
    if (!width || !height || !gray || gray.length < width * height) {
      throw new Error('Invalid WSQ decode result.');
    }

    // Converter grayscale 8-bit → ARGB (0xAARRGGBB), igual ao BufferedImage do Java/JNBIS
    const pixels = new Int32Array(width * height);
    for (let i = 0; i < width * height; i++) {
      const g = gray[i];
      pixels[i] = (0xff << 24) | (g << 16) | (g << 8) | g;
    }

    return new DecodedImage(width, height, pixels);
  }
}
