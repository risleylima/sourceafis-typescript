// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js
// IDÊNTICO ao fingerprintio-java/ansi378v2009am1/ValidateAnsi.java

/**
 * Validação específica para templates ANSI 378-2009 AM1
 * Classe interna (não exportada) - equivalente a package-private no Java
 */
export class ValidateAnsi {
  /**
   * Valida que um ângulo está no range 0-179 (específico ANSI)
   */
  static angle(value: number, message: string): void {
    if (value < 0 || value > 179) {
      throw new Error(message);
    }
  }

  /**
   * Valida qualidade ANSI 2009 AM1 (0-100, 254=failed, 255=not attempted)
   */
  static quality(value: number, message: string): void {
    if (!((value >= 0 && value <= 100) || value === 254 || value === 255)) {
      throw new Error(message);
    }
  }
}

