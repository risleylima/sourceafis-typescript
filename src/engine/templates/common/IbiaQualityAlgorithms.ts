// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js
// IDÊNTICO ao fingerprintio-java/common/IbiaQualityAlgorithms.java

/**
 * IBIA-assigned quality algorithm codes.
 * Only the most commonly used codes are listed here.
 * 
 * @see {@link https://www.ibia.org/cbeff/iso/biometric-quality-algorithm-identifiers|IBIA-registered quality algorithms}
 */
export class IbiaQualityAlgorithms {
  /**
   * Code for NIST NFIQ algorithm (0x377d).
   * It should be used in conjunction with IbiaOrganizations.NIST.
   */
  static readonly NIST_NFIQ = 0x377d;
  
  /**
   * Special placeholder code for unknown algorithm (0x0001).
   * It should be used in conjunction with IbiaOrganizations.UNKNOWN.
   */
  static readonly UNKNOWN = 0x0001;
}

