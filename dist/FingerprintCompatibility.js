"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FingerprintCompatibility = void 0;
const FingerprintTemplate_1 = require("./FingerprintTemplate");
const TemplateCodec_1 = require("./engine/templates/TemplateCodec");
const SearchTemplate_1 = require("./engine/templates/SearchTemplate");
class FingerprintCompatibility {
    constructor() {
    }
    static version() {
        return '1.0.0';
    }
    static importTemplates(template, handler) {
        if (!template) {
            throw new Error('Template cannot be null');
        }
        const exceptionHandler = handler || { handle: () => { } };
        try {
            const format = (0, TemplateCodec_1.identifyTemplateFormat)(template);
            if (format === null || !TemplateCodec_1.TemplateCodec.ALL.has(format)) {
                throw new Error('Unsupported template format.');
            }
            const codec = TemplateCodec_1.TemplateCodec.ALL.get(format);
            const featureTemplates = codec.decode(template, exceptionHandler);
            return featureTemplates.map(ft => new FingerprintTemplate_1.FingerprintTemplate(new SearchTemplate_1.SearchTemplate(ft)));
        }
        catch (ex) {
            try {
                new FingerprintTemplate_1.FingerprintTemplate(template);
            }
            catch {
                throw ex;
            }
            throw new Error('Use FingerprintTemplate constructor to parse native templates.');
        }
    }
    static importTemplate(template) {
        if (!template) {
            throw new Error('Template cannot be null');
        }
        const templates = this.importTemplates(template);
        if (templates.length === 0) {
            throw new Error('No fingerprints found in the template.');
        }
        return templates[0];
    }
    static exportTemplates(format, ...templates) {
        if (!format) {
            throw new Error('Format cannot be null');
        }
        if (!templates) {
            throw new Error('Templates cannot be null');
        }
        if (!TemplateCodec_1.TemplateCodec.ALL.has(format)) {
            throw new Error('Unsupported template format.');
        }
        const codec = TemplateCodec_1.TemplateCodec.ALL.get(format);
        const featureTemplates = templates.map(t => t.inner.features());
        return codec.encode(featureTemplates);
    }
}
exports.FingerprintCompatibility = FingerprintCompatibility;
//# sourceMappingURL=FingerprintCompatibility.js.map