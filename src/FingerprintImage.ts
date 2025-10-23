// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FingerprintImageOptions } from './FingerprintImageOptions';
import { DoubleMatrix } from './engine/primitives/DoubleMatrix';

/**
 * Pixels e metadados da imagem de impressão digital.
 * Esta classe captura todas as informações de impressão digital que estão disponíveis antes da
 * construção de FingerprintTemplate.
 * Consiste em dados de pixels e informações adicionais em FingerprintImageOptions.
 * Como o algoritmo SourceAFIS não é invariante de escala, todas as imagens devem ter DPI
 * configurado explicitamente chamando FingerprintImageOptions.dpi().
 * 
 * A aplicação deve iniciar o processamento de impressões digitais construindo uma instância de
 * FingerprintImage e então passá-la para FingerprintTemplate.
 * 
 * A imagem de impressão digital pode estar em um dos formatos de imagem suportados (PNG, JPEG, ...),
 * caso em que o construtor com Buffer é usado, ou pode ser uma imagem em escala de cinza bruta,
 * para a qual o construtor com width, height, e buffer é usado.
 */
export class FingerprintImage {
  public readonly dpi: number;
  public readonly matrix: DoubleMatrix;
  
  /**
   * Decodifica imagem de impressão digital em formato padrão.
   * A imagem deve conter impressão digital preta em fundo branco
   * na resolução especificada chamando FingerprintImageOptions.dpi().
   * 
   * A imagem pode estar em qualquer formato comumente usado para armazenar imagens de impressões digitais,
   * incluindo PNG, JPEG, BMP. O SourceAFIS tentará decodificar a imagem usando bibliotecas Node.js.
   * 
   * @param image imagem de impressão digital em um dos formatos suportados
   * @param options informações adicionais sobre a imagem ou null para opções padrão
   * @throws Error se image for null
   * @throws Error se o formato da imagem não for suportado ou a imagem estiver corrompida
   */
  constructor(image: Buffer, options?: FingerprintImageOptions);
  
  /**
   * Lê imagem de impressão digital em escala de cinza bruta do array de bytes.
   * A imagem deve conter impressão digital preta em fundo branco
   * na resolução especificada chamando FingerprintImageOptions.dpi().
   * 
   * Os pixels são representados como bytes não assinados de 8 bits com 0 significando preto e 255 significando branco.
   * Os pixels no buffer são ordenados do canto superior esquerdo para o inferior direito em linhas horizontais.
   * O tamanho do buffer deve ser igual a width * height.
   * 
   * @param width largura da imagem
   * @param height altura da imagem
   * @param pixels pixels da imagem ordenados do canto superior esquerdo para o inferior direito em linhas horizontais
   * @param options informações adicionais sobre a imagem ou null para opções padrão
   * @throws Error se pixels for null
   * @throws Error se width ou height não for positivo ou se o comprimento de pixels não for width * height
   */
  constructor(width: number, height: number, pixels: Buffer, options?: FingerprintImageOptions);
  
  constructor(
    imageOrWidth: Buffer | number,
    optionsOrHeight?: FingerprintImageOptions | number,
    pixels?: Buffer,
    options?: FingerprintImageOptions
  ) {
    if (typeof imageOrWidth === 'number') {
      // Construtor de imagem bruta
      const width = imageOrWidth;
      const height = optionsOrHeight as number;
      
      if (!pixels) {
        throw new Error('Pixels buffer is required');
      }
      if (width <= 0 || height <= 0 || pixels.length !== width * height) {
        throw new RangeError('Invalid image dimensions or pixel buffer size');
      }
      
      const opts = options || new FingerprintImageOptions();
      this.dpi = opts.dpiValue;
      this.matrix = new DoubleMatrix(width, height);
      
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          this.matrix.set(x, y, 1 - pixels[y * width + x] / 255.0);
        }
      }
    } else {
      // Construtor de imagem codificada
      const image = imageOrWidth;
      const opts = (optionsOrHeight as FingerprintImageOptions) || new FingerprintImageOptions();
      
      if (!image) {
        throw new Error('Image buffer is required');
      }
      
      this.dpi = opts.dpiValue;
      
      // Importa sharp dinamicamente para decodificar imagens
      try {
        const sharp = require('sharp');
        const decoded = this.decodeImage(image, sharp);
        
        this.matrix = new DoubleMatrix(decoded.width, decoded.height);
        
        // Converte RGBA para escala de cinza
        for (let y = 0; y < decoded.height; y++) {
          for (let x = 0; x < decoded.width; x++) {
            const idx = (y * decoded.width + x) * 4;
            const r = decoded.pixels[idx];
            const g = decoded.pixels[idx + 1];
            const b = decoded.pixels[idx + 2];
            const color = r + g + b;
            this.matrix.set(x, y, 1 - color * (1.0 / (3.0 * 255.0)));
          }
        }
      } catch (error) {
        throw new Error(`Failed to decode image: ${error}`);
      }
    }
  }
  
  private decodeImage(_image: Buffer, _sharp: any): { width: number; height: number; pixels: Buffer } {
    // Esta é uma implementação síncrona simplificada
    // Em produção, você pode querer fazer isso de forma assíncrona
    throw new Error('Image decoding not fully implemented. Use raw grayscale constructor.');
  }
}

