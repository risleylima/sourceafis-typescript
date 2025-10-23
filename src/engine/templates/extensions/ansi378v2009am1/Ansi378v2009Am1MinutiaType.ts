// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Minutia type (MINTYPE).
 * Baseado em fingerprintio-java/Ansi378v2009Am1MinutiaType.java
 * 
 * @see https://templates.machinezoo.com/ansi378-2009Am1#mintype
 */
export enum Ansi378v2009Am1MinutiaType {
  /** Either ending or bifurcation (code 00 binary). */
  EITHER = 0,
  /** Ridge ending (code 01 binary). */
  ENDING = 1,
  /** Ridge bifurcation (code 10 binary). */
  BIFURCATION = 2
}

