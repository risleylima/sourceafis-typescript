// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js
// IDÊNTICO ao fingerprintio-java/iso19794p1v2011/Iso19794p1v2011Format.java

/**
 * Information about optional fields in ISO/IEC 19794-1:2011 template.
 * This information comes from individual ISO 19794-X specifications.
 * Every ISO 19794-X spec defines its own template format that specializes ISO 19794-1.
 */
export class Iso19794p1v2011Format {
  /**
   * Length of format-specific template header fields.
   */
  extraHeaderLength: number = 0;
  
  /**
   * Format includes sensor vendor ID (DEVVENDOR) field.
   */
  hasSensorVendor: boolean = false;
  
  /**
   * Format includes sensor ID (DEVID) field.
   */
  hasSensorId: boolean = false;
  
  /**
   * Format includes quality record (QRECORD) fields.
   */
  hasQuality: boolean = false;
  
  /**
   * Format includes certification record (CERTIFICATE) fields.
   */
  hasCertificates: boolean = false;
}

