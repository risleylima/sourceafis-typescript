// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FeatureTemplate } from '../FeatureTemplate';
import { FeatureMinutia } from '../../features/FeatureMinutia';
import { MinutiaType } from '../../features/MinutiaType';
import { DoubleAngle } from '../../primitives/DoubleAngle';
import { FloatAngle } from '../../primitives/FloatAngle';
import { TemplateResolution } from '../TemplateResolution';
import { TemplateCodec, ExceptionHandler } from '../TemplateCodec';
import { 
  Ansi378v2009Am1Template,
  Ansi378v2009Am1Fingerprint,
  Ansi378v2009Am1Minutia,
  Ansi378v2009Am1MinutiaType as IoMinutiaType
} from '../extensions';

/**
 * Codec para formato ANSI INCITS 378-2009 Amendment 1
 * REFATORADO para usar Ansi378v2009Am1Template (idêntico ao Java)
 */
export class Ansi378v2009Am1Codec extends TemplateCodec {
  encode(templates: FeatureTemplate[]): Buffer {
    const iotemplate = new Ansi378v2009Am1Template();
    iotemplate.fingerprints = templates.map((template, index) => 
      Ansi378v2009Am1Codec.encodeFingerprint(index, template)
    );
    return iotemplate.toByteArray();
  }

  decode(serialized: Buffer, handler: ExceptionHandler): FeatureTemplate[] {
    const iotemplate = Ansi378v2009Am1Template.decode(serialized, handler);
    return iotemplate.fingerprints.map(fp => Ansi378v2009Am1Codec.decodeFingerprint(fp));
  }

  private static encodeFingerprint(offset: number, template: FeatureTemplate): Ansi378v2009Am1Fingerprint {
    const resolution = Math.round(500 / 2.54);
    const iofingerprint = new Ansi378v2009Am1Fingerprint();
    iofingerprint.view = offset;
    iofingerprint.width = template.size.x;
    iofingerprint.height = template.size.y;
    iofingerprint.resolutionX = resolution;
    iofingerprint.resolutionY = resolution;
    iofingerprint.minutiae = template.minutiae.map(m => Ansi378v2009Am1Codec.encodeMinutia(m));
    return iofingerprint;
  }

  private static decodeFingerprint(iofingerprint: Ansi378v2009Am1Fingerprint): FeatureTemplate {
    const resolution = new TemplateResolution();
    resolution.dpiX = iofingerprint.resolutionX * 2.54;
    resolution.dpiY = iofingerprint.resolutionY * 2.54;
    return new FeatureTemplate(
      resolution.decode(iofingerprint.width, iofingerprint.height),
      iofingerprint.minutiae.map(m => Ansi378v2009Am1Codec.decodeMinutia(m, resolution))
    );
  }

  private static encodeMinutia(minutia: FeatureMinutia): Ansi378v2009Am1Minutia {
    const iominutia = new Ansi378v2009Am1Minutia();
    iominutia.positionX = minutia.position.x;
    iominutia.positionY = minutia.position.y;
    iominutia.angle = Ansi378v2009Am1Codec.encodeAngle(minutia.direction);
    iominutia.type = Ansi378v2009Am1Codec.encodeMinutiaType(minutia.type);
    return iominutia;
  }

  private static decodeMinutia(iominutia: Ansi378v2009Am1Minutia, resolution: TemplateResolution): FeatureMinutia {
    return new FeatureMinutia(
      resolution.decode(iominutia.positionX, iominutia.positionY),
      Ansi378v2009Am1Codec.decodeAngle(iominutia.angle),
      Ansi378v2009Am1Codec.decodeMinutiaType(iominutia.type)
    );
  }

  private static encodeAngle(angle: number): number {
    return Math.ceil(DoubleAngle.complementary(angle) * DoubleAngle.INV_PI2 * 360 / 2) % 180;
  }

  private static decodeAngle(ioangle: number): number {
    return FloatAngle.complementary(((2 * ioangle - 1 + 360) % 360) / 360.0 * FloatAngle.PI2);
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
