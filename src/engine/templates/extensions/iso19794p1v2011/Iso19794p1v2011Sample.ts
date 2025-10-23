// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js
// IDÊNTICO ao fingerprintio-java/iso19794p1v2011/Iso19794p1v2011Sample.java

import { Iso19794p1v2011DateTime } from './Iso19794p1v2011DateTime';
import { Iso19794p1v2011Quality } from './Iso19794p1v2011Quality';
import { Iso19794p1v2011Certificate } from './Iso19794p1v2011Certificate';
import { Iso19794p1v2011Format } from './Iso19794p1v2011Format';
import { IbiaOrganizations } from '../../common';
import { ExceptionHandler } from '../../TemplateCodec';

/**
 * Biometric sample (SAMPLE).
 * 
 * @see https://templates.machinezoo.com/iso-19794-1-2011#sample
 */
export class Iso19794p1v2011Sample {
  /**
   * Capture date and time (DATETIME).
   */
  datetime: Iso19794p1v2011DateTime = new Iso19794p1v2011DateTime();
  
  /**
   * Sensor technology (DEVTECH).
   */
  sensorType: number = 0;
  
  /**
   * Sensor vendor ID (DEVVENDOR).
   * Defaults to IbiaOrganizations.UNKNOWN.
   */
  sensorVendor: number = IbiaOrganizations.UNKNOWN;
  
  /**
   * Sensor ID (DEVID).
   */
  sensorId: number = 0;
  
  /**
   * List of quality records (QRECORD).
   */
  qrecords: Iso19794p1v2011Quality[] = [];
  
  /**
   * List of certification records (CERTIFICATE).
   */
  certificates: Iso19794p1v2011Certificate[] = [];
  
  /**
   * Format-specific sample header fields and biometric data.
   */
  data: Buffer = Buffer.alloc(0);
  
  constructor() {}
  
  static read(
    template: Buffer, 
    offset: number, 
    handler: ExceptionHandler, 
    format: Iso19794p1v2011Format, 
    hasCertificates: boolean
  ): { sample: Iso19794p1v2011Sample; newOffset: number } {
    const sample = new Iso19794p1v2011Sample();
    
    const length = template.readUInt32BE(offset);
    offset += 4;
    
    if (length < 14) {
      handler.handle(new Error('Length of biometric sample must be at least 14 bytes.'));
    }
    
    const remaining = template.length - offset - (length - 4);
    
    const { datetime, newOffset: dateOffset } = Iso19794p1v2011DateTime.read(template, offset);
    sample.datetime = datetime;
    offset = dateOffset;
    
    sample.sensorType = template.readUInt8(offset);
    offset += 1;
    
    if (format.hasSensorVendor) {
      sample.sensorVendor = template.readUInt16BE(offset);
      offset += 2;
    }
    
    if (format.hasSensorId) {
      sample.sensorId = template.readUInt16BE(offset);
      offset += 2;
    }
    
    if (format.hasQuality) {
      const qcount = template.readUInt8(offset);
      offset += 1;
      
      for (let i = 0; i < qcount; i++) {
        const { quality, newOffset: qOffset } = Iso19794p1v2011Quality.read(template, offset);
        sample.qrecords.push(quality);
        offset = qOffset;
      }
    }
    
    if (hasCertificates) {
      const certCount = template.readUInt8(offset);
      offset += 1;
      
      for (let i = 0; i < certCount; i++) {
        const { certificate, newOffset: certOffset } = Iso19794p1v2011Certificate.read(template, offset);
        sample.certificates.push(certificate);
        offset = certOffset;
      }
    }
    
    const availableBytes = template.length - offset;
    if (availableBytes < remaining) {
      handler.handle(new Error('Sample length in bytes is not large enough to accommodate sample header.'));
    }
    
    const dataLength = availableBytes - remaining;
    sample.data = template.slice(offset, offset + dataLength);
    offset += dataLength;
    
    return { sample, newOffset: offset };
  }
  
  write(format: Iso19794p1v2011Format): Buffer {
    const buffers: Buffer[] = [];
    
    // LENGTH (4 bytes)
    const lengthBuffer = Buffer.alloc(4);
    lengthBuffer.writeUInt32BE(this.measure(format), 0);
    buffers.push(lengthBuffer);
    
    // DATETIME (9 bytes)
    buffers.push(this.datetime.write());
    
    // DEVTECH (1 byte)
    buffers.push(Buffer.from([this.sensorType]));
    
    // DEVVENDOR (2 bytes, optional)
    if (format.hasSensorVendor) {
      const vendorBuffer = Buffer.alloc(2);
      vendorBuffer.writeUInt16BE(this.sensorVendor, 0);
      buffers.push(vendorBuffer);
    }
    
    // DEVID (2 bytes, optional)
    if (format.hasSensorId) {
      const idBuffer = Buffer.alloc(2);
      idBuffer.writeUInt16BE(this.sensorId, 0);
      buffers.push(idBuffer);
    }
    
    // QRECORDS (optional)
    if (format.hasQuality) {
      buffers.push(Buffer.from([this.qrecords.length]));
      for (const quality of this.qrecords) {
        buffers.push(quality.write());
      }
    }
    
    // CERTIFICATES (optional)
    if (format.hasCertificates) {
      buffers.push(Buffer.from([this.certificates.length]));
      for (const certificate of this.certificates) {
        buffers.push(certificate.write());
      }
    }
    
    // DATA (variable)
    buffers.push(this.data);
    
    return Buffer.concat(buffers);
  }
  
  measure(format: Iso19794p1v2011Format): number {
    let length = 14; // LENGTH(4) + DATETIME(9) + DEVTECH(1)
    
    if (format.hasSensorVendor) {
      length += 2;
    }
    
    if (format.hasSensorId) {
      length += 2;
    }
    
    if (format.hasQuality) {
      length += 1; // Count byte
      length += 5 * this.qrecords.length;
    }
    
    if (format.hasCertificates) {
      length += 1; // Count byte
      length += 3 * this.certificates.length;
    }
    
    length += this.data.length;
    
    return length;
  }
  
  validate(format: Iso19794p1v2011Format): void {
    if (!this.datetime) {
      throw new Error('Timestamp must be non-null (even if filled with defaults).');
    }
    this.datetime.validate();
    
    if (this.sensorVendor < 0 || this.sensorVendor > 0xFFFF) {
      throw new Error('Sensor vendor must be a 16-bit unsigned number.');
    }
    if (!format.hasSensorVendor) {
      if (this.sensorVendor !== 0) {
        throw new Error('Modality-specific format does not have sensor vendor field.');
      }
    }
    
    if (this.sensorId < 0 || this.sensorId > 0xFFFF) {
      throw new Error('Sensor ID must be a 16-bit unsigned number.');
    }
    if (!format.hasSensorId) {
      if (this.sensorId !== 0) {
        throw new Error('Modality-specific format does not have sensor ID field.');
      }
    }
    
    if (!this.qrecords) {
      throw new Error('List of quality records must be non-null.');
    }
    for (const quality of this.qrecords) {
      quality.validate();
    }
    if (!format.hasQuality && this.qrecords.length > 0) {
      throw new Error('Modality-specific format does not have quality record fields.');
    }
    
    if (!this.certificates) {
      throw new Error('List of certificates must be non-null.');
    }
    for (const certificate of this.certificates) {
      certificate.validate();
    }
    if (!format.hasCertificates && this.certificates.length > 0) {
      throw new Error('Modality-specific format does not have certificate records.');
    }
    
    if (!this.data) {
      throw new Error('Biometric data of the sample must be non-null.');
    }
  }
}

