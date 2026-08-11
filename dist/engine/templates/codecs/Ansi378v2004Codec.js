"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ansi378v2004Codec = void 0;
const FeatureTemplate_1 = require("../FeatureTemplate");
const FeatureMinutia_1 = require("../../features/FeatureMinutia");
const MinutiaType_1 = require("../../features/MinutiaType");
const DoubleAngle_1 = require("../../primitives/DoubleAngle");
const FloatAngle_1 = require("../../primitives/FloatAngle");
const TemplateResolution_1 = require("../TemplateResolution");
const TemplateCodec_1 = require("../TemplateCodec");
const extensions_1 = require("../extensions");
class Ansi378v2004Codec extends TemplateCodec_1.TemplateCodec {
    encode(templates) {
        const resolution = Math.round(500 / 2.54);
        const iotemplate = new extensions_1.Ansi378v2004Template();
        iotemplate.width = templates.reduce((max, t) => Math.max(max, t.size.x), 500);
        iotemplate.height = templates.reduce((max, t) => Math.max(max, t.size.y), 500);
        iotemplate.resolutionX = resolution;
        iotemplate.resolutionY = resolution;
        iotemplate.fingerprints = templates.map((template, index) => Ansi378v2004Codec.encodeFingerprint(index, template));
        return iotemplate.toByteArray();
    }
    decode(serialized, handler) {
        const iotemplate = extensions_1.Ansi378v2004Template.decode(serialized, handler);
        const resolution = new TemplateResolution_1.TemplateResolution();
        resolution.dpiX = iotemplate.resolutionX * 2.54;
        resolution.dpiY = iotemplate.resolutionY * 2.54;
        return iotemplate.fingerprints.map(fp => Ansi378v2004Codec.decodeFingerprint(fp, iotemplate, resolution));
    }
    static encodeFingerprint(offset, template) {
        const iofingerprint = new extensions_1.Ansi378v2004Fingerprint();
        iofingerprint.view = offset;
        iofingerprint.minutiae = template.minutiae.map(m => Ansi378v2004Codec.encodeMinutia(m));
        return iofingerprint;
    }
    static decodeFingerprint(iofingerprint, iotemplate, resolution) {
        return new FeatureTemplate_1.FeatureTemplate(resolution.decode(iotemplate.width, iotemplate.height), iofingerprint.minutiae.map(m => Ansi378v2004Codec.decodeMinutia(m, resolution)));
    }
    static encodeMinutia(minutia) {
        const iominutia = new extensions_1.Ansi378v2004Minutia();
        iominutia.positionX = minutia.position.x;
        iominutia.positionY = minutia.position.y;
        iominutia.angle = Ansi378v2004Codec.encodeAngle(minutia.direction);
        iominutia.type = Ansi378v2004Codec.encodeMinutiaType(minutia.type);
        return iominutia;
    }
    static decodeMinutia(iominutia, resolution) {
        return new FeatureMinutia_1.FeatureMinutia(resolution.decode(iominutia.positionX, iominutia.positionY), Ansi378v2004Codec.decodeAngle(iominutia.angle), Ansi378v2004Codec.decodeMinutiaType(iominutia.type));
    }
    static encodeAngle(angle) {
        return Math.ceil(DoubleAngle_1.DoubleAngle.complementary(angle) * DoubleAngle_1.DoubleAngle.INV_PI2 * 360 / 2) % 180;
    }
    static decodeAngle(ioangle) {
        return FloatAngle_1.FloatAngle.complementary(((2 * ioangle - 1 + 360) % 360) / 360.0 * FloatAngle_1.FloatAngle.PI2);
    }
    static encodeMinutiaType(type) {
        switch (type) {
            case MinutiaType_1.MinutiaType.ENDING:
                return extensions_1.Ansi378v2004MinutiaType.ENDING;
            case MinutiaType_1.MinutiaType.BIFURCATION:
                return extensions_1.Ansi378v2004MinutiaType.BIFURCATION;
            default:
                return extensions_1.Ansi378v2004MinutiaType.ENDING;
        }
    }
    static decodeMinutiaType(iotype) {
        switch (iotype) {
            case extensions_1.Ansi378v2004MinutiaType.ENDING:
                return MinutiaType_1.MinutiaType.ENDING;
            case extensions_1.Ansi378v2004MinutiaType.BIFURCATION:
                return MinutiaType_1.MinutiaType.BIFURCATION;
            default:
                return MinutiaType_1.MinutiaType.ENDING;
        }
    }
}
exports.Ansi378v2004Codec = Ansi378v2004Codec;
//# sourceMappingURL=Ansi378v2004Codec.js.map