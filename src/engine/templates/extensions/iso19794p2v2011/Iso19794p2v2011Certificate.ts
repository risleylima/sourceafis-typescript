// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Iso19794p2v2011CertificationScheme } from './Iso19794p2v2011CertificationScheme';
import { IbiaOrganizations } from '../../common/IbiaOrganizations';

/**
 * Certification record (CERTIFICATE).
 * Baseado em fingerprintio-java/Iso19794p2v2011Certificate.java
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2011#certificate
 */
export class Iso19794p2v2011Certificate {
  /**
   * Certification authority (CERTIFIEDBY).
   * Defaults to IbiaOrganizations.UNKNOWN.
   */
  authority: number = IbiaOrganizations.UNKNOWN;
  
  /**
   * Certification scheme (CERTTYPE).
   */
  scheme: Iso19794p2v2011CertificationScheme = Iso19794p2v2011CertificationScheme.IMAGE_QUALITY_FOR_AFIS;
  
  constructor() {}
  
  validate(): void {
    if (this.authority === 0 || this.authority > 0xFFFF) {
      throw new Error('Certification authority must be a non-zero 16-bit unsigned number.');
    }
    if (this.scheme === null || this.scheme === undefined) {
      throw new Error('Certification scheme must be non-null.');
    }
  }
}

