// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Edge picking method (STARTYPE).
 * Baseado em fingerprintio-java/Ansi378v2004CountType.java
 * 
 * @see https://templates.machinezoo.com/ansi378-2004#startype
 */
export enum Ansi378v2004CountType {
  /**
   * Custom (code 0).
   */
  CUSTOM = 0,
  
  /**
   * Quadrants (code 1).
   */
  QUADRANTS = 1,
  
  /**
   * Octants (code 2).
   */
  OCTANTS = 2
}

