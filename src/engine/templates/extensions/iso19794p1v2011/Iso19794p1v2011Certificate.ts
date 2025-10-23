// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js
// IDÊNTICO ao fingerprintio-java/iso19794p1v2011/Iso19794p1v2011Certificate.java

import { IbiaOrganizations } from '../../common';

/**
 * Certification record (CERTIFICATE).
 * 
 * @see https://templates.machinezoo.com/iso-19794-1-2011#certificate
 */
export class Iso19794p1v2011Certificate {
  /**
   * Certification authority (CERTIFIEDBY).
   * Defaults to IbiaOrganizations.UNKNOWN.
   */
  authority: number = IbiaOrganizations.UNKNOWN;
  
  /**
   * Certification scheme (CERTTYPE).
   */
  scheme: number = 0;
  
  constructor() {}
  
  static read(data: Buffer, offset: number): { certificate: Iso19794p1v2011Certificate; newOffset: number } {
    const certificate = new Iso19794p1v2011Certificate();
    
    certificate.authority = data.readUInt16BE(offset);
    offset += 2;
    
    certificate.scheme = data.readUInt8(offset);
    offset += 1;
    
    return { certificate, newOffset: offset };
  }
  
  write(): Buffer {
    const buffer = Buffer.alloc(3);
    
    buffer.writeUInt16BE(this.authority, 0);
    buffer.writeUInt8(this.scheme, 2);
    
    return buffer;
  }
  
  validate(): void {
    if (this.authority === 0 || this.authority > 0xFFFF) {
      throw new Error('Certification authority must be a non-zero 16-bit unsigned number.');
    }
    if (this.scheme < 0 || this.scheme > 0xFF) {
      throw new Error('Certification scheme must be an 8-bit unsigned number.');
    }
  }
}

