"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p1v2011Certificate = void 0;
const common_1 = require("../../common");
class Iso19794p1v2011Certificate {
    constructor() {
        this.authority = common_1.IbiaOrganizations.UNKNOWN;
        this.scheme = 0;
    }
    static read(data, offset) {
        const certificate = new Iso19794p1v2011Certificate();
        certificate.authority = data.readUInt16BE(offset);
        offset += 2;
        certificate.scheme = data.readUInt8(offset);
        offset += 1;
        return { certificate, newOffset: offset };
    }
    write() {
        const buffer = Buffer.alloc(3);
        buffer.writeUInt16BE(this.authority, 0);
        buffer.writeUInt8(this.scheme, 2);
        return buffer;
    }
    validate() {
        if (this.authority === 0 || this.authority > 0xFFFF) {
            throw new Error('Certification authority must be a non-zero 16-bit unsigned number.');
        }
        if (this.scheme < 0 || this.scheme > 0xFF) {
            throw new Error('Certification scheme must be an 8-bit unsigned number.');
        }
    }
}
exports.Iso19794p1v2011Certificate = Iso19794p1v2011Certificate;
//# sourceMappingURL=Iso19794p1v2011Certificate.js.map