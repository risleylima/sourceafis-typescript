// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Minutia type (MINTYPE).
 * Baseado em fingerprintio-java/Iso19794p2v2011MinutiaType.java
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2011#mintype
 */
export enum Iso19794p2v2011MinutiaType {
  /** Other minutia type (code 00 binary). */
  OTHER = 0,
  /** Ridge ending (code 01 binary). */
  ENDING = 1,
  /** Ridge bifurcation (code 10 binary). */
  BIFURCATION = 2
}

