// Part of SourceAFIS for TypeScript: https://sourceafis.machinezoo.com
// Port of ImageDecoder.java

import { DecodedImage } from './DecodedImage';

/**
 * Decoder abstrato de imagens.
 * Não podemos usar apenas ImageIO/sharp, porque impressões digitais frequentemente
 * vêm em formatos não suportados. Para esses casos, temos vários decoders que são
 * tentados em ordem para cada imagem.
 */
export abstract class ImageDecoder {
  /**
   * Verifica se a implementação do decoder está disponível.
   * Se não estiver, podemos produzir mensagem de erro compreensível
   * ao invés de ClassNotFoundException/ModuleNotFoundError.
   */
  abstract available(): boolean;
  
  /**
   * Nome do decoder (para mensagens de erro)
   */
  abstract name(): string;
  
  /**
   * Decodifica a imagem.
   * Nunca retorna null. Lança exceção se falhar ao decodificar,
   * incluindo casos onde o decoder simplesmente não suporta o formato.
   */
  abstract decode(image: Buffer): DecodedImage;
  
  /**
   * Lista de todos os decoders disponíveis.
   * Ordem é significativa: se múltiplos decoders suportam o formato,
   * o primeiro ganha. Esta lista é ordenada para favorecer formatos
   * e decoders mais comuns.
   * 
   * Inicializado lazily para evitar dependência circular.
   */
  private static _all: ImageDecoder[] | null = null;
  
  private static get ALL(): ImageDecoder[] {
    if (!ImageDecoder._all) {
      // Import dinâmico para evitar dependência circular
      const { UniversalImageDecoder } = require('./UniversalImageDecoder');
      const { WSQDecoder } = require('./WSQDecoder');
      ImageDecoder._all = [
        new UniversalImageDecoder(),
        new WSQDecoder(),
      ];
    }
    return ImageDecoder._all;
  }
  
  /**
   * Tenta decodificar a imagem usando todos os decoders disponíveis.
   * Equivalente ao ImageDecoder.decodeAny() do Java.
   */
  static decodeAny(image: Buffer): DecodedImage {
    const exceptions = new Map<ImageDecoder, Error>();
    
    for (const decoder of ImageDecoder.ALL) {
      try {
        if (!decoder.available()) {
          throw new Error('Image decoder is not available.');
        }
        return decoder.decode(image);
      } catch (ex: any) {
        exceptions.set(decoder, ex);
      }
    }
    
    // Criar mensagem de erro detalhada com todas as exceções
    const errorMessages = Array.from(exceptions.entries())
      .map(([decoder, ex]) => `${decoder.name()} = '${this.formatError(ex)}'`)
      .join(', ');
    
    throw new Error(`Unsupported image format [${errorMessages}].`);
  }
  
  /**
   * Formata cadeia de exceções (causa raiz)
   */
  private static formatError(exception: Error): string {
    const ancestors: Error[] = [];
    let current: any = exception;
    
    while (current) {
      ancestors.push(current);
      current = current.cause || (current as any).originalError;
    }
    
    return ancestors
      .map(ex => ex.toString())
      .join(' -> ');
  }
}
