// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FeatureTemplate } from '../FeatureTemplate';
import { FeatureMinutia } from '../../features/FeatureMinutia';
import { MinutiaType } from '../../features/MinutiaType';
import { DoubleAngle } from '../../primitives/DoubleAngle';
import { FloatAngle } from '../../primitives/FloatAngle';
import { TemplateResolution } from '../TemplateResolution';
import { TemplateCodec, ExceptionHandler } from '../TemplateCodec';
import { 
  Ansi378v2004Template,
  Ansi378v2004Fingerprint,
  Ansi378v2004Minutia,
  Ansi378v2004MinutiaType as IoMinutiaType
} from '../extensions';

/**
 * Codec para formato ANSI INCITS 378-2004
 * REFATORADO para usar Ansi378v2004Template (idêntico ao Java)
 */
export class Ansi378v2004Codec extends TemplateCodec {
  encode(templates: FeatureTemplate[]): Buffer {
    const resolution = Math.round(500 / 2.54);
    const iotemplate = new Ansi378v2004Template();
    
    iotemplate.width = templates.reduce((max, t) => Math.max(max, t.size.x), 500);
    iotemplate.height = templates.reduce((max, t) => Math.max(max, t.size.y), 500);
    iotemplate.resolutionX = resolution;
    iotemplate.resolutionY = resolution;
    iotemplate.fingerprints = templates.map((template, index) => 
      Ansi378v2004Codec.encodeFingerprint(index, template)
    );
    
    return iotemplate.toByteArray();
  }

  decode(serialized: Buffer, handler: ExceptionHandler): FeatureTemplate[] {
    const iotemplate = Ansi378v2004Template.decode(serialized, handler);
    const resolution = new TemplateResolution();
    resolution.dpiX = iotemplate.resolutionX * 2.54;
    resolution.dpiY = iotemplate.resolutionY * 2.54;
    
    return iotemplate.fingerprints.map(fp => 
      Ansi378v2004Codec.decodeFingerprint(fp, iotemplate, resolution)
    );
  }

  private static encodeFingerprint(offset: number, template: FeatureTemplate): Ansi378v2004Fingerprint {
    const iofingerprint = new Ansi378v2004Fingerprint();
    iofingerprint.view = offset;
    iofingerprint.minutiae = template.minutiae.map(m => Ansi378v2004Codec.encodeMinutia(m));
    return iofingerprint;
  }

  private static decodeFingerprint(
    iofingerprint: Ansi378v2004Fingerprint,
    iotemplate: Ansi378v2004Template,
    resolution: TemplateResolution
  ): FeatureTemplate {
    return new FeatureTemplate(
      resolution.decode(iotemplate.width, iotemplate.height),
      iofingerprint.minutiae.map(m => Ansi378v2004Codec.decodeMinutia(m, resolution))
    );
  }

  private static encodeMinutia(minutia: FeatureMinutia): Ansi378v2004Minutia {
    const iominutia = new Ansi378v2004Minutia();
    iominutia.positionX = minutia.position.x;
    iominutia.positionY = minutia.position.y;
    iominutia.angle = Ansi378v2004Codec.encodeAngle(minutia.direction);
    iominutia.type = Ansi378v2004Codec.encodeMinutiaType(minutia.type);
    return iominutia;
  }

  private static decodeMinutia(iominutia: Ansi378v2004Minutia, resolution: TemplateResolution): FeatureMinutia {
    return new FeatureMinutia(
      resolution.decode(iominutia.positionX, iominutia.positionY),
      Ansi378v2004Codec.decodeAngle(iominutia.angle),
      Ansi378v2004Codec.decodeMinutiaType(iominutia.type)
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
