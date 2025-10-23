// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FeatureTemplate } from './FeatureTemplate';
import { Ansi378v2004Codec } from './codecs/Ansi378v2004Codec';
import { Ansi378v2009Codec } from './codecs/Ansi378v2009Codec';
import { Ansi378v2009Am1Codec } from './codecs/Ansi378v2009Am1Codec';
import { Iso19794p2v2005Codec } from './codecs/Iso19794p2v2005Codec';
import { Iso19794p2v2011Codec } from './codecs/Iso19794p2v2011Codec';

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
 * Codec abstrato para templates (ISO/ANSI)
 * Implementação completa dos formatos binários ISO/ANSI para interoperabilidade
 */
export abstract class TemplateCodec {
  abstract encode(templates: FeatureTemplate[]): Buffer;
  abstract decode(serialized: Buffer, handler: ExceptionHandler): FeatureTemplate[];

  static readonly ALL = new Map<TemplateFormat, TemplateCodec>([
    [TemplateFormat.ANSI_378_2004, new Ansi378v2004Codec()],
    [TemplateFormat.ANSI_378_2009, new Ansi378v2009Codec()],
    [TemplateFormat.ANSI_378_2009_AM1, new Ansi378v2009Am1Codec()],
    [TemplateFormat.ISO_19794_2_2005, new Iso19794p2v2005Codec()],
    [TemplateFormat.ISO_19794_2_2011, new Iso19794p2v2011Codec()]
  ]);
}

// Re-export codecs
export { Ansi378v2004Codec, Ansi378v2009Codec, Ansi378v2009Am1Codec, Iso19794p2v2005Codec, Iso19794p2v2011Codec };

