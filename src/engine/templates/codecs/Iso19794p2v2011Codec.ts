// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FeatureTemplate } from '../FeatureTemplate';
import { FeatureMinutia } from '../../features/FeatureMinutia';
import { MinutiaType } from '../../features/MinutiaType';
import { DoubleAngle } from '../../primitives/DoubleAngle';
import { FloatAngle } from '../../primitives/FloatAngle';
import { TemplateResolution } from '../TemplateResolution';
import { TemplateCodec, ExceptionHandler } from '../TemplateCodec';
import { 
  Iso19794p2v2011Template,
  Iso19794p2v2011Fingerprint,
  Iso19794p2v2011Minutia,
  Iso19794p2v2011MinutiaType as IoMinutiaType,
  Iso19794p2v2011EndingType
} from '../extensions';

/**
 * Codec para formato ISO/IEC 19794-2:2011
 * REFATORADO para usar Iso19794p2v2011Template (idêntico ao Java)
 */
export class Iso19794p2v2011Codec extends TemplateCodec {
  encode(templates: FeatureTemplate[]): Buffer {
    const iotemplate = new Iso19794p2v2011Template();
    iotemplate.fingerprints = templates.map((template, index) => 
      Iso19794p2v2011Codec.encodeFingerprint(index, template)
    );
    return iotemplate.toByteArray();
  }

  decode(serialized: Buffer, handler: ExceptionHandler): FeatureTemplate[] {
    const iotemplate = Iso19794p2v2011Template.decode(serialized, handler);
    return iotemplate.fingerprints.map(fp => Iso19794p2v2011Codec.decodeFingerprint(fp));
  }

  private static encodeFingerprint(offset: number, template: FeatureTemplate): Iso19794p2v2011Fingerprint {
    const resolution = Math.round(500 / 2.54);
    const iofingerprint = new Iso19794p2v2011Fingerprint();
    iofingerprint.view = offset;
    iofingerprint.width = template.size.x;
    iofingerprint.height = template.size.y;
    iofingerprint.resolutionX = resolution;
    iofingerprint.resolutionY = resolution;
    iofingerprint.endingType = Iso19794p2v2011EndingType.RIDGE_SKELETON_ENDPOINT;
    iofingerprint.minutiae = template.minutiae.map(m => Iso19794p2v2011Codec.encodeMinutia(m));
    return iofingerprint;
  }

  private static decodeFingerprint(iofingerprint: Iso19794p2v2011Fingerprint): FeatureTemplate {
    const resolution = new TemplateResolution();
    resolution.dpiX = iofingerprint.resolutionX * 2.54;
    resolution.dpiY = iofingerprint.resolutionY * 2.54;
    return new FeatureTemplate(
      resolution.decode(iofingerprint.width, iofingerprint.height),
      iofingerprint.minutiae.map(m => Iso19794p2v2011Codec.decodeMinutia(m, resolution))
    );
  }

  private static encodeMinutia(minutia: FeatureMinutia): Iso19794p2v2011Minutia {
    const iominutia = new Iso19794p2v2011Minutia();
    iominutia.positionX = minutia.position.x;
    iominutia.positionY = minutia.position.y;
    iominutia.angle = Iso19794p2v2011Codec.encodeAngle(minutia.direction);
    iominutia.type = Iso19794p2v2011Codec.encodeMinutiaType(minutia.type);
    return iominutia;
  }

  private static decodeMinutia(iominutia: Iso19794p2v2011Minutia, resolution: TemplateResolution): FeatureMinutia {
    return new FeatureMinutia(
      resolution.decode(iominutia.positionX, iominutia.positionY),
      Iso19794p2v2011Codec.decodeAngle(iominutia.angle),
      Iso19794p2v2011Codec.decodeMinutiaType(iominutia.type)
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
