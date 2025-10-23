// Part of SourceAFIS for TypeScript: https://sourceafis.machinezoo.com
// Port of DecodedImage.java

/**
 * Imagem decodificada em formato raw ARGB.
 * Formato idêntico ao BufferedImage.TYPE_INT_ARGB do Java:
 * - 8 bits para alpha (0xFF = opaco, 0x00 = transparente)
 * - 8 bits para red
 * - 8 bits para green
 * - 8 bits para blue
 * Ordenação dos bits: do mais significativo para o menos significativo (ARGB)
 */
export class DecodedImage {
  width: number;
  height: number;
  /**
   * Array de pixels em formato ARGB (32-bit integers)
   * Formato: 0xAARRGGBB
   */
  pixels: Int32Array;

  constructor(width: number, height: number, pixels: Int32Array) {
    this.width = width;
    this.height = height;
    this.pixels = pixels;
  }
}
