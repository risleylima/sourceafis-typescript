// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Estimativas de memória para objetos TypeScript/Node.js
 * Baseado no JOL (Java Object Layout) mas adaptado para V8
 */
export class MemoryEstimates {
  private static detectBitness(): number {
    // Node.js geralmente roda em 64-bit
    return process.arch === 'x64' || process.arch === 'arm64' ? 64 : 32;
  }

  private static readonly BITNESS = MemoryEstimates.detectBitness();

  /**
   * Tamanho de uma referência (ponteiro)
   * V8 usa compressed pointers em heaps < 4GB
   */
  static readonly REFERENCE = 4;

  /**
   * Mark word no layout padrão de objetos
   */
  private static readonly MARK = MemoryEstimates.BITNESS / 8;

  /**
   * Header de objeto: mark word + class pointer
   */
  private static readonly OBJECT_HEADER = MemoryEstimates.MARK + MemoryEstimates.REFERENCE;

  /**
   * Padding para alinhamento
   */
  private static readonly PADDING = 8;

  private static pad(padding: number, size: number): number {
    return Math.floor((size + padding - 1) / padding) * padding;
  }

  private static padDefault(size: number): number {
    return MemoryEstimates.pad(MemoryEstimates.PADDING, size);
  }

  /**
   * Calcula tamanho de um objeto com fields e alignment
   */
  static object(fields: number, alignment: number): number {
    return MemoryEstimates.padDefault(
      MemoryEstimates.pad(alignment, MemoryEstimates.OBJECT_HEADER) + fields
    );
  }

  /**
   * Header de array: object header + 32-bit length
   */
  private static readonly ARRAY_HEADER = MemoryEstimates.OBJECT_HEADER + 4;

  /**
   * Calcula tamanho de um array
   */
  static array(component: number, count: number): number {
    return MemoryEstimates.padDefault(
      MemoryEstimates.pad(component, MemoryEstimates.ARRAY_HEADER) + component * count
    );
  }
}
