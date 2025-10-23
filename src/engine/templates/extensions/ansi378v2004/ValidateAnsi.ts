// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js
// IDÊNTICO ao fingerprintio-java/ValidateAnsi.java

/**
 * Validação específica para templates ANSI
 * Classe interna (não exportada) - equivalente a package-private no Java
 */
export class ValidateAnsi {
  /**
   * Valida que um ângulo está no range 0-179 (180 valores × 2 graus = 360°)
   * Baseado em https://templates.machinezoo.com/ansi378-2004#minangle
   */
  static angle(value: number, message: string): void {
    if (value < 0 || value > 179) {
      throw new Error(message);
    }
  }
}

