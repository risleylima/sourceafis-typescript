// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Edge picking method (STARTYPE).
 * Baseado em fingerprintio-java/Iso19794p2v2011CountType.java
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2011#startype
 */
export enum Iso19794p2v2011CountType {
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

