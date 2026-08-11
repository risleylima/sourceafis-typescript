"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2011Codec = exports.Iso19794p2v2005Codec = exports.Ansi378v2009Am1Codec = exports.Ansi378v2009Codec = exports.Ansi378v2004Codec = exports.TemplateCodec = exports.TemplateFormat = void 0;
exports.identifyTemplateFormat = identifyTemplateFormat;
var TemplateFormat;
(function (TemplateFormat) {
    TemplateFormat["ANSI_378_2004"] = "ANSI_378_2004";
    TemplateFormat["ANSI_378_2009"] = "ANSI_378_2009";
    TemplateFormat["ANSI_378_2009_AM1"] = "ANSI_378_2009_AM1";
    TemplateFormat["ISO_19794_2_2005"] = "ISO_19794_2_2005";
    TemplateFormat["ISO_19794_2_2011"] = "ISO_19794_2_2011";
})(TemplateFormat || (exports.TemplateFormat = TemplateFormat = {}));
function identifyTemplateFormat(template) {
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
class TemplateCodec {
    static get ALL() {
        if (!TemplateCodec._ALL) {
            const { Ansi378v2004Codec } = require('./codecs/Ansi378v2004Codec');
            const { Ansi378v2009Codec } = require('./codecs/Ansi378v2009Codec');
            const { Ansi378v2009Am1Codec } = require('./codecs/Ansi378v2009Am1Codec');
            const { Iso19794p2v2005Codec } = require('./codecs/Iso19794p2v2005Codec');
            const { Iso19794p2v2011Codec } = require('./codecs/Iso19794p2v2011Codec');
            TemplateCodec._ALL = new Map([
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
exports.TemplateCodec = TemplateCodec;
TemplateCodec._ALL = null;
var Ansi378v2004Codec_1 = require("./codecs/Ansi378v2004Codec");
Object.defineProperty(exports, "Ansi378v2004Codec", { enumerable: true, get: function () { return Ansi378v2004Codec_1.Ansi378v2004Codec; } });
var Ansi378v2009Codec_1 = require("./codecs/Ansi378v2009Codec");
Object.defineProperty(exports, "Ansi378v2009Codec", { enumerable: true, get: function () { return Ansi378v2009Codec_1.Ansi378v2009Codec; } });
var Ansi378v2009Am1Codec_1 = require("./codecs/Ansi378v2009Am1Codec");
Object.defineProperty(exports, "Ansi378v2009Am1Codec", { enumerable: true, get: function () { return Ansi378v2009Am1Codec_1.Ansi378v2009Am1Codec; } });
var Iso19794p2v2005Codec_1 = require("./codecs/Iso19794p2v2005Codec");
Object.defineProperty(exports, "Iso19794p2v2005Codec", { enumerable: true, get: function () { return Iso19794p2v2005Codec_1.Iso19794p2v2005Codec; } });
var Iso19794p2v2011Codec_1 = require("./codecs/Iso19794p2v2011Codec");
Object.defineProperty(exports, "Iso19794p2v2011Codec", { enumerable: true, get: function () { return Iso19794p2v2011Codec_1.Iso19794p2v2011Codec; } });
//# sourceMappingURL=TemplateCodec.js.map