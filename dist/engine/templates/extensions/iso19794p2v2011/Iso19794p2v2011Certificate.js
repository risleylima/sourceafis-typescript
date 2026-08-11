"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2011Certificate = void 0;
const Iso19794p2v2011CertificationScheme_1 = require("./Iso19794p2v2011CertificationScheme");
const IbiaOrganizations_1 = require("../../common/IbiaOrganizations");
class Iso19794p2v2011Certificate {
    constructor() {
        this.authority = IbiaOrganizations_1.IbiaOrganizations.UNKNOWN;
        this.scheme = Iso19794p2v2011CertificationScheme_1.Iso19794p2v2011CertificationScheme.IMAGE_QUALITY_FOR_AFIS;
    }
    validate() {
        if (this.authority === 0 || this.authority > 0xFFFF) {
            throw new Error('Certification authority must be a non-zero 16-bit unsigned number.');
        }
        if (this.scheme === null || this.scheme === undefined) {
            throw new Error('Certification scheme must be non-null.');
        }
    }
}
exports.Iso19794p2v2011Certificate = Iso19794p2v2011Certificate;
//# sourceMappingURL=Iso19794p2v2011Certificate.js.map