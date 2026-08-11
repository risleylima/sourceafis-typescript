"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p1v2011Quality = void 0;
const common_1 = require("../../common");
class Iso19794p1v2011Quality {
    constructor() {
        this.quality = 255;
        this.vendor = common_1.IbiaOrganizations.UNKNOWN;
        this.algorithm = 0;
    }
    static read(data, offset) {
        const quality = new Iso19794p1v2011Quality();
        quality.quality = data.readUInt8(offset);
        offset += 1;
        quality.vendor = data.readUInt16BE(offset);
        offset += 2;
        quality.algorithm = data.readUInt16BE(offset);
        offset += 2;
        return { quality, newOffset: offset };
    }
    write() {
        const buffer = Buffer.alloc(5);
        buffer.writeUInt8(this.quality, 0);
        buffer.writeUInt16BE(this.vendor, 1);
        buffer.writeUInt16BE(this.algorithm, 3);
        return buffer;
    }
    validate() {
        if (!((this.quality >= 0 && this.quality <= 100) || this.quality === 255)) {
            throw new Error('Sample quality must be in range 0 through 100 or special value 255.');
        }
        if (this.vendor < 0 || this.vendor > 0xFFFF) {
            throw new Error('Quality algorithm vendor must be a 16-bit unsigned number.');
        }
        if (this.algorithm < 0 || this.algorithm > 0xFFFF) {
            throw new Error('Quality algorithm must be a 16-bit unsigned number.');
        }
    }
}
exports.Iso19794p1v2011Quality = Iso19794p1v2011Quality;
//# sourceMappingURL=Iso19794p1v2011Quality.js.map