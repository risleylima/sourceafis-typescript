"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2011Template = void 0;
const Iso19794p2v2011Fingerprint_1 = require("./Iso19794p2v2011Fingerprint");
const Iso19794p1v2011Template_1 = require("../iso19794p1v2011/Iso19794p1v2011Template");
const Iso19794p1v2011Format_1 = require("../iso19794p1v2011/Iso19794p1v2011Format");
const Iso19794p1v2011Modality_1 = require("../iso19794p1v2011/Iso19794p1v2011Modality");
class Iso19794p2v2011Template {
    constructor() {
        this.fingerprints = [];
    }
    static accepts(template) {
        if (template.length < Iso19794p2v2011Template.MAGIC.length) {
            return false;
        }
        if (!template.slice(0, Iso19794p2v2011Template.MAGIC.length).equals(Iso19794p2v2011Template.MAGIC)) {
            return false;
        }
        try {
            let offset = Iso19794p2v2011Template.MAGIC.length;
            const total = template.readUInt32BE(offset);
            offset += 4;
            const count = template.readUInt16BE(offset);
            offset += 2;
            offset += 1;
            let sum = 0;
            for (let i = 0; i < count; i++) {
                const length = template.readUInt32BE(offset);
                offset += 4;
                if (length < 34) {
                    return false;
                }
                sum += length;
                offset += length - 4;
            }
            return total === 15 + sum;
        }
        catch (ex) {
            return false;
        }
    }
    static decode(template, handler) {
        if (!Iso19794p2v2011Template.accepts(template)) {
            throw new Error('This is not an ISO/IEC 19794-2:2011 off-card template.');
        }
        try {
            const decoded = Iso19794p1v2011Template_1.Iso19794p1v2011Template.decode(template, handler, Iso19794p2v2011Template.FORMAT);
            const t = new Iso19794p2v2011Template();
            t.fingerprints = decoded.samples.map(s => Iso19794p2v2011Fingerprint_1.Iso19794p2v2011Fingerprint.fromSample(s, handler));
            try {
                t.validate();
            }
            catch (error) {
                handler.handle(error);
            }
            return t;
        }
        catch (ex) {
            throw ex;
        }
    }
    toByteArray() {
        this.validate();
        const container = new Iso19794p1v2011Template_1.Iso19794p1v2011Template();
        container.modality = Iso19794p1v2011Modality_1.Iso19794p1v2011Modality.ISO_19794_2;
        container.versionMajor = 3;
        container.versionMinor = 0;
        container.samples = this.fingerprints.map(fp => fp.toSample());
        return container.toByteArray(Iso19794p2v2011Template.FORMAT);
    }
    validate() {
        if (this.fingerprints.length < 1 || this.fingerprints.length > 176) {
            throw new Error('Fingerprint count must be in range 1 through 176.');
        }
        for (const fp of this.fingerprints) {
            fp.validate();
        }
        const keys = this.fingerprints.map(fp => (fp.position << 16) + fp.view);
        const uniqueKeys = new Set(keys);
        if (keys.length !== uniqueKeys.size) {
            throw new Error('Every fingerprint must have a unique combination of finger position and view offset.');
        }
        const grouped = new Map();
        for (const fp of this.fingerprints) {
            if (!grouped.has(fp.position)) {
                grouped.set(fp.position, []);
            }
            grouped.get(fp.position).push(fp);
        }
        for (const [_position, list] of grouped.entries()) {
            for (let i = 0; i < list.length; i++) {
                if (list[i].view < 0 || list[i].view > list.length - 1) {
                    throw new Error('Fingerprint view numbers must be assigned contiguously, starting from zero.');
                }
            }
            const sorted = [...list].sort((a, b) => a.view - b.view);
            for (let i = 0; i < list.length; i++) {
                if (list[i] !== sorted[i]) {
                    throw new Error('Fingerprints with the same finger position must be sorted by view number.');
                }
            }
        }
    }
}
exports.Iso19794p2v2011Template = Iso19794p2v2011Template;
Iso19794p2v2011Template.MAGIC = Buffer.from([0x46, 0x4D, 0x52, 0x00, 0x30, 0x33, 0x30, 0x00]);
Iso19794p2v2011Template.FORMAT = (() => {
    const format = new Iso19794p1v2011Format_1.Iso19794p1v2011Format();
    format.hasSensorVendor = true;
    format.hasSensorId = true;
    format.hasQuality = true;
    format.hasCertificates = true;
    return format;
})();
//# sourceMappingURL=Iso19794p2v2011Template.js.map