// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { Iso19794p2v2011Fingerprint } from './Iso19794p2v2011Fingerprint';
import { Iso19794p2v2011Position } from './Iso19794p2v2011Position';
import { Iso19794p1v2011Template } from '../iso19794p1v2011/Iso19794p1v2011Template';
import { Iso19794p1v2011Format } from '../iso19794p1v2011/Iso19794p1v2011Format';
import { Iso19794p1v2011Modality } from '../iso19794p1v2011/Iso19794p1v2011Modality';
import { ExceptionHandler } from '../../TemplateCodec';

/**
 * ISO/IEC 19794-2:2011 off-card template.
 * Baseado em fingerprintio-java/Iso19794p2v2011Template.java
 * 
 * @see https://templates.machinezoo.com/iso-19794-2-2011
 */
export class Iso19794p2v2011Template {
  private static readonly MAGIC = Buffer.from([0x46, 0x4D, 0x52, 0x00, 0x30, 0x33, 0x30, 0x00]); // 'FMR\0030\0'
  
  private static readonly FORMAT: Iso19794p1v2011Format = (() => {
    const format = new Iso19794p1v2011Format();
    format.hasSensorVendor = true;
    format.hasSensorId = true;
    format.hasQuality = true;
    format.hasCertificates = true;
    return format;
  })();
  
  /**
   * List of fingerprints (FINGERPRINT).
   */
  fingerprints: Iso19794p2v2011Fingerprint[] = [];
  
  constructor() {}
  
  /**
   * Checks whether provided template is an ISO/IEC 19794-2:2011 off-card template.
   * Baseado em Iso19794p2v2011Template.java linha 36-61
   */
  static accepts(template: Buffer): boolean {
    if (template.length < Iso19794p2v2011Template.MAGIC.length) {
      return false;
    }
    
    if (!template.slice(0, Iso19794p2v2011Template.MAGIC.length).equals(Iso19794p2v2011Template.MAGIC)) {
      return false;
    }
    
    try {
      let offset = Iso19794p2v2011Template.MAGIC.length;
      
      const total = template.readUInt32BE(offset);
      offset += 4;
      
      const count = template.readUInt16BE(offset);
      offset += 2;
      
      offset += 1; // Skip reserved byte
      
      let sum = 0;
      for (let i = 0; i < count; i++) {
        const length = template.readUInt32BE(offset);
        offset += 4;
        
        // Allow zero minutia count when just checking template format
        if (length < 34) {
          return false;
        }
        
        sum += length;
        offset += length - 4;
      }
      
      return total === 15 + sum;
    } catch (ex) {
      return false;
    }
  }
  
  static decode(template: Buffer, handler: ExceptionHandler): Iso19794p2v2011Template {
    if (!Iso19794p2v2011Template.accepts(template)) {
      throw new Error('This is not an ISO/IEC 19794-2:2011 off-card template.');
    }
    
    try {
      // Decodifica usando Iso19794p1v2011Template (Java linha 115)
      const decoded = Iso19794p1v2011Template.decode(template, handler, Iso19794p2v2011Template.FORMAT);
      
      // Converte samples para fingerprints (Java linha 116-118)
      const t = new Iso19794p2v2011Template();
      t.fingerprints = decoded.samples.map(s => Iso19794p2v2011Fingerprint.fromSample(s, handler));
      
      // Validate structure (Java linha 119)
      try {
        t.validate();
      } catch (error) {
        handler.handle(error as Error);
      }
      
      return t;
    } catch (ex) {
      throw ex;
    }
  }
  
  toByteArray(): Buffer {
    this.validate();
    
    // Cria container Iso19794p1v2011Template (Java linha 133-140)
    const container = new Iso19794p1v2011Template();
    container.modality = Iso19794p1v2011Modality.ISO_19794_2;
    container.versionMajor = 3;
    container.versionMinor = 0;
    container.samples = this.fingerprints.map(fp => fp.toSample());
    
    return container.toByteArray(Iso19794p2v2011Template.FORMAT);
  }
  
  private validate(): void {
    // ISO 2011 template validation (Java linha 142-158)
    if (this.fingerprints.length < 1 || this.fingerprints.length > 176) {
      throw new Error('Fingerprint count must be in range 1 through 176.');
    }
    
    for (const fp of this.fingerprints) {
      fp.validate();
    }
    
    // Check unique combination of position + view
    const keys = this.fingerprints.map(fp => (fp.position << 16) + fp.view);
    const uniqueKeys = new Set(keys);
    if (keys.length !== uniqueKeys.size) {
      throw new Error('Every fingerprint must have a unique combination of finger position and view offset.');
    }
    
    // Group by position and check contiguity and sorting
    const grouped = new Map<Iso19794p2v2011Position, Iso19794p2v2011Fingerprint[]>();
    for (const fp of this.fingerprints) {
      if (!grouped.has(fp.position)) {
        grouped.set(fp.position, []);
      }
      grouped.get(fp.position)!.push(fp);
    }
    
    for (const [_position, list] of grouped.entries()) {
      for (let i = 0; i < list.length; i++) {
        if (list[i].view < 0 || list[i].view > list.length - 1) {
          throw new Error('Fingerprint view numbers must be assigned contiguously, starting from zero.');
        }
      }
      
      // Check if sorted by view
      const sorted = [...list].sort((a, b) => a.view - b.view);
      for (let i = 0; i < list.length; i++) {
        if (list[i] !== sorted[i]) {
          throw new Error('Fingerprints with the same finger position must be sorted by view number.');
        }
      }
    }
  }
}
