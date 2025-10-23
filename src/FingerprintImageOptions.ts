// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Informações adicionais sobre a imagem de impressão digital.
 * FingerprintImageOptions pode ser passado para o construtor FingerprintImage
 * para fornecer informações adicionais sobre a imagem que complementam os dados de pixels.
 * Como o algoritmo SourceAFIS não é invariante de escala, todas as imagens devem ter
 * DPI configurado explicitamente chamando dpi().
 */
export class FingerprintImageOptions {
  private _dpi: number = 500;
  
  /**
   * Inicializa as opções padrão.
   */
  constructor() {}
  
  /**
   * Define a resolução da imagem. A resolução é medida em pontos por polegada (DPI).
   * O algoritmo SourceAFIS não é invariante de escala. Impressões digitais com DPI incorretamente
   * configurado podem falhar ao corresponder.
   * Verifique a especificação do seu leitor de impressões digitais para o valor correto de DPI.
   * DPI padrão é 500.
   * 
   * @param dpi resolução da imagem em DPI (dots per inch), geralmente em torno de 500
   * @returns this (método fluente)
   * @throws Error se o dpi for não-positivo, impossivelmente baixo, ou impossivelmente alto
   */
  dpi(dpi: number): FingerprintImageOptions {
    if (dpi < 20 || dpi > 20_000) {
      throw new Error('DPI must be between 20 and 20,000');
    }
    this._dpi = dpi;
    return this;
  }
  
  /**
   * Obtém o DPI configurado
   */
  get dpiValue(): number {
    return this._dpi;
  }
}

