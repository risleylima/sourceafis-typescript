"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2005Codec = void 0;
const FeatureTemplate_1 = require("../FeatureTemplate");
const FeatureMinutia_1 = require("../../features/FeatureMinutia");
const MinutiaType_1 = require("../../features/MinutiaType");
const DoubleAngle_1 = require("../../primitives/DoubleAngle");
const FloatAngle_1 = require("../../primitives/FloatAngle");
const TemplateResolution_1 = require("../TemplateResolution");
const TemplateCodec_1 = require("../TemplateCodec");
const extensions_1 = require("../extensions");
class Iso19794p2v2005Codec extends TemplateCodec_1.TemplateCodec {
    encode(templates) {
        const resolution = Math.round(500 / 2.54);
        const iotemplate = new extensions_1.Iso19794p2v2005Template();
        iotemplate.width = templates.reduce((max, t) => Math.max(max, t.size.x), 500);
        iotemplate.height = templates.reduce((max, t) => Math.max(max, t.size.y), 500);
        iotemplate.resolutionX = resolution;
        iotemplate.resolutionY = resolution;
        iotemplate.fingerprints = templates.map((template, index) => Iso19794p2v2005Codec.encodeFingerprint(index, template));
        return iotemplate.toByteArray();
    }
    decode(serialized, handler) {
        const iotemplate = extensions_1.Iso19794p2v2005Template.decode(serialized, handler);
        const resolution = new TemplateResolution_1.TemplateResolution();
        resolution.dpiX = iotemplate.resolutionX * 2.54;
        resolution.dpiY = iotemplate.resolutionY * 2.54;
        return iotemplate.fingerprints.map(fp => Iso19794p2v2005Codec.decodeFingerprint(fp, iotemplate, resolution));
    }
    static encodeFingerprint(offset, template) {
        const iofingerprint = new extensions_1.Iso19794p2v2005Fingerprint();
        iofingerprint.view = offset;
        iofingerprint.minutiae = template.minutiae.map(m => Iso19794p2v2005Codec.encodeMinutia(m));
        return iofingerprint;
    }
    static decodeFingerprint(iofingerprint, iotemplate, resolution) {
        return new FeatureTemplate_1.FeatureTemplate(resolution.decode(iotemplate.width, iotemplate.height), iofingerprint.minutiae.map(m => Iso19794p2v2005Codec.decodeMinutia(m, resolution)));
    }
    static encodeMinutia(minutia) {
        const iominutia = new extensions_1.Iso19794p2v2005Minutia();
        iominutia.positionX = minutia.position.x;
        iominutia.positionY = minutia.position.y;
        iominutia.angle = Iso19794p2v2005Codec.encodeAngle(minutia.direction);
        iominutia.type = Iso19794p2v2005Codec.encodeMinutiaType(minutia.type);
        return iominutia;
    }
    static decodeMinutia(iominutia, resolution) {
        return new FeatureMinutia_1.FeatureMinutia(resolution.decode(iominutia.positionX, iominutia.positionY), Iso19794p2v2005Codec.decodeAngle(iominutia.angle), Iso19794p2v2005Codec.decodeMinutiaType(iominutia.type));
    }
    static encodeAngle(angle) {
        return Math.round(DoubleAngle_1.DoubleAngle.complementary(angle) * DoubleAngle_1.DoubleAngle.INV_PI2 * 256) & 0xff;
    }
    static decodeAngle(ioangle) {
        return FloatAngle_1.FloatAngle.complementary(ioangle / 256.0 * FloatAngle_1.FloatAngle.PI2);
    }
    static encodeMinutiaType(type) {
        switch (type) {
            case MinutiaType_1.MinutiaType.ENDING:
                return extensions_1.Iso19794p2v2005MinutiaType.ENDING;
            case MinutiaType_1.MinutiaType.BIFURCATION:
                return extensions_1.Iso19794p2v2005MinutiaType.BIFURCATION;
            default:
                return extensions_1.Iso19794p2v2005MinutiaType.ENDING;
        }
    }
    static decodeMinutiaType(iotype) {
        switch (iotype) {
            case extensions_1.Iso19794p2v2005MinutiaType.ENDING:
                return MinutiaType_1.MinutiaType.ENDING;
            case extensions_1.Iso19794p2v2005MinutiaType.BIFURCATION:
                return MinutiaType_1.MinutiaType.BIFURCATION;
            default:
                return MinutiaType_1.MinutiaType.ENDING;
        }
    }
}
exports.Iso19794p2v2005Codec = Iso19794p2v2005Codec;
//# sourceMappingURL=Iso19794p2v2005Codec.js.map