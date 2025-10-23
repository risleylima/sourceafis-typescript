// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FeatureTemplate } from './FeatureTemplate';

/**
 * Exception handler interface for error handling
 */
export interface ExceptionHandler {
  handle(exception: Error): void;
}

/**
 * Template format enum
 */
export enum TemplateFormat {
  ANSI_378_2004 = 'ANSI_378_2004',
  ANSI_378_2009 = 'ANSI_378_2009',
  ANSI_378_2009_AM1 = 'ANSI_378_2009_AM1',
  ISO_19794_2_2005 = 'ISO_19794_2_2005',
  ISO_19794_2_2011 = 'ISO_19794_2_2011'
}

/**
 * Detects template format used to encode provided template.
 * IDÊNTICO ao fingerprintio-java/TemplateFormat.java
 * 
 * @param template serialized template in unknown format
 * @returns format of the template or null if template's format is not supported
 */
export function identifyTemplateFormat(template: Buffer): TemplateFormat | null {
  const { Ansi378v2004Template, Ansi378v2009Template, Ansi378v2009Am1Template, Iso19794p2v2005Template, Iso19794p2v2011Template } = require('./extensions');
  
  if (Ansi378v2004Template.accepts(template))
    return TemplateFormat.ANSI_378_2004;
  if (Ansi378v2009Template.accepts(template))
    return TemplateFormat.ANSI_378_2009;
  if (Ansi378v2009Am1Template.accepts(template))
    return TemplateFormat.ANSI_378_2009_AM1;
  if (Iso19794p2v2005Template.accepts(template))
    return TemplateFormat.ISO_19794_2_2005;
  if (Iso19794p2v2011Template.accepts(template))
    return TemplateFormat.ISO_19794_2_2011;
  return null;
}

/**
 * Codec abstrato para templates (ISO/ANSI)
 * Implementação completa dos formatos binários ISO/ANSI para interoperabilidade
 */
export abstract class TemplateCodec {
  abstract encode(templates: FeatureTemplate[]): Buffer;
  abstract decode(serialized: Buffer, handler: ExceptionHandler): FeatureTemplate[];

  private static _ALL: Map<TemplateFormat, TemplateCodec> | null = null;

  static get ALL(): Map<TemplateFormat, TemplateCodec> {
    if (!TemplateCodec._ALL) {
      // Lazy initialization to avoid circular dependency
      const { Ansi378v2004Codec } = require('./codecs/Ansi378v2004Codec');
      const { Ansi378v2009Codec } = require('./codecs/Ansi378v2009Codec');
      const { Ansi378v2009Am1Codec } = require('./codecs/Ansi378v2009Am1Codec');
      const { Iso19794p2v2005Codec } = require('./codecs/Iso19794p2v2005Codec');
      const { Iso19794p2v2011Codec } = require('./codecs/Iso19794p2v2011Codec');
      
      TemplateCodec._ALL = new Map<TemplateFormat, TemplateCodec>([
        [TemplateFormat.ANSI_378_2004, new Ansi378v2004Codec()],
        [TemplateFormat.ANSI_378_2009, new Ansi378v2009Codec()],
        [TemplateFormat.ANSI_378_2009_AM1, new Ansi378v2009Am1Codec()],
        [TemplateFormat.ISO_19794_2_2005, new Iso19794p2v2005Codec()],
        [TemplateFormat.ISO_19794_2_2011, new Iso19794p2v2011Codec()]
      ]);
    }
    return TemplateCodec._ALL;
  }
}

// Re-export codecs
export { Ansi378v2004Codec } from './codecs/Ansi378v2004Codec';
export { Ansi378v2009Codec } from './codecs/Ansi378v2009Codec';
export { Ansi378v2009Am1Codec } from './codecs/Ansi378v2009Am1Codec';
export { Iso19794p2v2005Codec } from './codecs/Iso19794p2v2005Codec';
export { Iso19794p2v2011Codec } from './codecs/Iso19794p2v2011Codec';

