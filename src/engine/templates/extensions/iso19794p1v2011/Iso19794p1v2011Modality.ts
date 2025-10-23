// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js
// IDÊNTICO ao fingerprintio-java/iso19794p1v2011/Iso19794p1v2011Modality.java

/**
 * File signature / magic number (MAGIC).
 * 
 * @see https://templates.machinezoo.com/iso-19794-1-2011#magic
 */
export enum Iso19794p1v2011Modality {
  /** ISO 19794-2: Fingerprint minutiae (FMR). */
  ISO_19794_2,
  /** ISO 19794-3: Fingerprint spectral data (FSP). */
  ISO_19794_3,
  /** ISO 19794-4: Fingerprint images (FIR). */
  ISO_19794_4,
  /** ISO 19794-5: Face images (FAC). */
  ISO_19794_5,
  /** ISO 19794-6: Iris images (IIR). */
  ISO_19794_6,
  /** ISO 19794-7: Raw signature (SDI). */
  ISO_19794_7,
  /** ISO 19794-8: Fingerprint skeletons (FSK). */
  ISO_19794_8,
  /** ISO 19794-9: Vascular images (VIR). */
  ISO_19794_9,
  /** ISO 19794-10: Hand geometry (HND). */
  ISO_19794_10,
  /** ISO 19794-11: Processed signature (SPD). */
  ISO_19794_11,
  /** ISO 19794-13: Voice (VDI). */
  ISO_19794_13,
  /** ISO 19794-14: DNA material (DNA). */
  ISO_19794_14
}

/**
 * Magic bytes for each modality.
 */
export const Iso19794p1v2011ModalityMagic: Map<Iso19794p1v2011Modality, Buffer> = new Map([
  [Iso19794p1v2011Modality.ISO_19794_2, Buffer.from('FMR\0', 'ascii')],
  [Iso19794p1v2011Modality.ISO_19794_3, Buffer.from('FSP\0', 'ascii')],
  [Iso19794p1v2011Modality.ISO_19794_4, Buffer.from('FIR\0', 'ascii')],
  [Iso19794p1v2011Modality.ISO_19794_5, Buffer.from('FAC\0', 'ascii')],
  [Iso19794p1v2011Modality.ISO_19794_6, Buffer.from('IIR\0', 'ascii')],
  [Iso19794p1v2011Modality.ISO_19794_7, Buffer.from('SDI\0', 'ascii')],
  [Iso19794p1v2011Modality.ISO_19794_8, Buffer.from('FSK\0', 'ascii')],
  [Iso19794p1v2011Modality.ISO_19794_9, Buffer.from('VIR\0', 'ascii')],
  [Iso19794p1v2011Modality.ISO_19794_10, Buffer.from('HND\0', 'ascii')],
  [Iso19794p1v2011Modality.ISO_19794_11, Buffer.from('SPD\0', 'ascii')],
  [Iso19794p1v2011Modality.ISO_19794_13, Buffer.from('VDI\0', 'ascii')],
  [Iso19794p1v2011Modality.ISO_19794_14, Buffer.from('DNA\0', 'ascii')]
]);

