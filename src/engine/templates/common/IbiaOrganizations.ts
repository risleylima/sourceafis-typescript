// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js
// IDÊNTICO ao fingerprintio-java/common/IbiaOrganizations.java

/**
 * IBIA-assigned organization codes.
 * Only the most commonly used codes are listed here.
 * 
 * @see {@link https://www.ibia.org/cbeff/iso/biometric-organizations|IBIA-registered organizations}
 */
export class IbiaOrganizations {
  /**
   * Organization code of NIST (0x000f).
   */
  static readonly NIST = 0x000f;
  
  /**
   * Organization code of INCITS (0x001b).
   */
  static readonly INCITS = 0x001b;
  
  /**
   * Organization code of ISO (0x0101).
   */
  static readonly ISO = 0x0101;
  
  /**
   * Special placeholder organization code for unknown organization (0x0103).
   */
  static readonly UNKNOWN = 0x0103;
  
  /**
   * Special placeholder organization code for testing (0xfffe).
   */
  static readonly TEST = 0xfffe;
}

