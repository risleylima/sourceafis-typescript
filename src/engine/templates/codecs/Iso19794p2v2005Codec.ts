// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FeatureTemplate } from '../FeatureTemplate';
import { FeatureMinutia } from '../../features/FeatureMinutia';
import { MinutiaType } from '../../features/MinutiaType';
import { DoubleAngle } from '../../primitives/DoubleAngle';
import { FloatAngle } from '../../primitives/FloatAngle';
import { TemplateResolution } from '../TemplateResolution';
import { TemplateCodec, ExceptionHandler } from '../TemplateCodec';
import { 
  Iso19794p2v2005Template,
  Iso19794p2v2005Fingerprint,
  Iso19794p2v2005Minutia,
  Iso19794p2v2005MinutiaType as IoMinutiaType
} from '../extensions';

/**
 * Codec para formato ISO/IEC 19794-2:2005
 * REFATORADO para usar Iso19794p2v2005Template (idêntico ao Java)
 */
export class Iso19794p2v2005Codec extends TemplateCodec {
  encode(templates: FeatureTemplate[]): Buffer {
    const resolution = Math.round(500 / 2.54);
    const iotemplate = new Iso19794p2v2005Template();
    
    iotemplate.width = templates.reduce((max, t) => Math.max(max, t.size.x), 500);
    iotemplate.height = templates.reduce((max, t) => Math.max(max, t.size.y), 500);
    iotemplate.resolutionX = resolution;
    iotemplate.resolutionY = resolution;
    iotemplate.fingerprints = templates.map((template, index) => 
      Iso19794p2v2005Codec.encodeFingerprint(index, template)
    );
    
    return iotemplate.toByteArray();
  }

  decode(serialized: Buffer, handler: ExceptionHandler): FeatureTemplate[] {
    const iotemplate = Iso19794p2v2005Template.decode(serialized, handler);
    const resolution = new TemplateResolution();
    resolution.dpiX = iotemplate.resolutionX * 2.54;
    resolution.dpiY = iotemplate.resolutionY * 2.54;
    
    return iotemplate.fingerprints.map(fp => 
      Iso19794p2v2005Codec.decodeFingerprint(fp, iotemplate, resolution)
    );
  }

  private static encodeFingerprint(offset: number, template: FeatureTemplate): Iso19794p2v2005Fingerprint {
    const iofingerprint = new Iso19794p2v2005Fingerprint();
    iofingerprint.view = offset;
    iofingerprint.minutiae = template.minutiae.map(m => Iso19794p2v2005Codec.encodeMinutia(m));
    return iofingerprint;
  }

  private static decodeFingerprint(
    iofingerprint: Iso19794p2v2005Fingerprint,
    iotemplate: Iso19794p2v2005Template,
    resolution: TemplateResolution
  ): FeatureTemplate {
    return new FeatureTemplate(
      resolution.decode(iotemplate.width, iotemplate.height),
      iofingerprint.minutiae.map(m => Iso19794p2v2005Codec.decodeMinutia(m, resolution))
    );
  }

  private static encodeMinutia(minutia: FeatureMinutia): Iso19794p2v2005Minutia {
    const iominutia = new Iso19794p2v2005Minutia();
    iominutia.positionX = minutia.position.x;
    iominutia.positionY = minutia.position.y;
    iominutia.angle = Iso19794p2v2005Codec.encodeAngle(minutia.direction);
    iominutia.type = Iso19794p2v2005Codec.encodeMinutiaType(minutia.type);
    return iominutia;
  }

  private static decodeMinutia(iominutia: Iso19794p2v2005Minutia, resolution: TemplateResolution): FeatureMinutia {
    return new FeatureMinutia(
      resolution.decode(iominutia.positionX, iominutia.positionY),
      Iso19794p2v2005Codec.decodeAngle(iominutia.angle),
      Iso19794p2v2005Codec.decodeMinutiaType(iominutia.type)
    );
  }

  private static encodeAngle(angle: number): number {
    return Math.round(DoubleAngle.complementary(angle) * DoubleAngle.INV_PI2 * 256) & 0xff;
  }

  private static decodeAngle(ioangle: number): number {
    return FloatAngle.complementary(ioangle / 256.0 * FloatAngle.PI2);
  }

  private static encodeMinutiaType(type: MinutiaType): IoMinutiaType {
    switch (type) {
      case MinutiaType.ENDING:
        return IoMinutiaType.ENDING;
      case MinutiaType.BIFURCATION:
        return IoMinutiaType.BIFURCATION;
      default:
        return IoMinutiaType.ENDING;
    }
  }

  private static decodeMinutiaType(iotype: IoMinutiaType): MinutiaType {
    switch (iotype) {
      case IoMinutiaType.ENDING:
        return MinutiaType.ENDING;
      case IoMinutiaType.BIFURCATION:
        return MinutiaType.BIFURCATION;
      default:
        return MinutiaType.ENDING;
    }
  }
}
