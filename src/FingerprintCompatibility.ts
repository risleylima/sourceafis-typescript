// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FingerprintTemplate } from './FingerprintTemplate';
import { TemplateCodec, TemplateFormat, ExceptionHandler, identifyTemplateFormat } from './engine/templates/TemplateCodec';
import { SearchTemplate } from './engine/templates/SearchTemplate';

/**
 * Coleção de métodos para exportação e importação de formatos de template de impressão digital estrangeiros.
 * Apenas formatos publicamente documentados implementados em FingerprintIO são suportados,
 * especificamente ANSI 378 (2004, 2009, e 2009/Am1) e ISO 19794-2 (2005 e 2011 variantes off-card).
 * 
 * Port of FingerprintCompatibility.java
 */
export class FingerprintCompatibility {
  private constructor() {
    // Utility class
  }

  /**
   * Obtém a versão do SourceAFIS atualmente em execução.
   * Útil durante upgrades quando a aplicação precisa lidar com possível
   * incompatibilidade de template entre versões.
   */
  static version(): string {
    return '1.0.0';
  }

  /**
   * Valida e converte template não-nativo para lista de templates nativos SourceAFIS.
   * Vários templates nativos podem ser retornados para um template não-nativo,
   * porque muitos formatos não-nativos podem conter múltiplas impressões digitais
   * enquanto templates nativos SourceAFIS sempre contêm uma impressão digital.
   */
  static importTemplates(template: Buffer, handler?: ExceptionHandler): FingerprintTemplate[] {
    if (!template) {
      throw new Error('Template cannot be null');
    }

    const exceptionHandler = handler || { handle: () => {} }; // silence by default

    try {
      const format = identifyTemplateFormat(template);
      if (format === null || !TemplateCodec.ALL.has(format)) {
        throw new Error('Unsupported template format.');
      }

      const codec = TemplateCodec.ALL.get(format)!;
      const featureTemplates = codec.decode(template, exceptionHandler);

      return featureTemplates.map(ft => new FingerprintTemplate(new SearchTemplate(ft)));
    } catch (ex: any) {
      // Se não é nenhum dos formatos conhecidos, tenta formato nativo
      try {
        // Tenta como template nativo
        new FingerprintTemplate(template);
      } catch {
        // Não é template nativo, lança exceção original
        throw ex;
      }
      throw new Error('Use FingerprintTemplate constructor to parse native templates.');
    }
  }

  /**
   * Converte template não-nativo para template nativo SourceAFIS.
   * Template não-nativo único pode conter múltiplas impressões. Este método retorna a primeira.
   */
  static importTemplate(template: Buffer): FingerprintTemplate {
    if (!template) {
      throw new Error('Template cannot be null');
    }

    const templates = this.importTemplates(template);
    if (templates.length === 0) {
      throw new Error('No fingerprints found in the template.');
    }

    return templates[0];
  }

  /**
   * Converte um ou mais templates nativos para formato de template não-nativo.
   * Vários templates nativos podem ser fornecidos, porque muitos formatos
   * não-nativos podem codificar várias impressões digitais em um template.
   */
  static exportTemplates(format: TemplateFormat, ...templates: FingerprintTemplate[]): Buffer {
    if (!format) {
      throw new Error('Format cannot be null');
    }
    if (!templates) {
      throw new Error('Templates cannot be null');
    }

    if (!TemplateCodec.ALL.has(format)) {
      throw new Error('Unsupported template format.');
    }

    const codec = TemplateCodec.ALL.get(format)!;
    const featureTemplates = templates.map(t => (t as any).inner.features());

    return codec.encode(featureTemplates);
  }
}

