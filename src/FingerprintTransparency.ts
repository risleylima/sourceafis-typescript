// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * API de transparência do algoritmo que captura estruturas de dados intermediárias
 * 
 * Stub funcional - implementação completa para debug pode ser expandida
 * Ver: https://sourceafis.machinezoo.com/transparency/
 */
export abstract class FingerprintTransparency {
  /**
   * Filtra chaves de dados de transparência
   * Padrão: aceita todas as chaves
   */
  accepts(_key: string): boolean {
    return true;
  }

  /**
   * Registra dados de transparência
   * Subclasses podem sobrescrever para processar dados
   */
  take(_key: string, _mime: string, _data: Buffer): void {
    // Stub: não faz nada por padrão
  }

  /**
   * Variante legado (deprecated) de take()
   */
  protected capture(_key: string, _data: Map<string, () => Buffer>): void {
    // Stub: compatibilidade legado
  }

  /**
   * Desativa logging e libera recursos
   */
  close(): void {
    // Stub: nada a fazer
  }

  /**
   * Cria logger que escreve para arquivo ZIP
   * Stub: retorna implementação vazia
   */
  static zip(_outputPath: string): FingerprintTransparency {
    return new (class extends FingerprintTransparency {})();
  }
}

