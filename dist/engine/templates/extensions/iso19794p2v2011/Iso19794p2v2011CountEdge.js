"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2011CountEdge = void 0;
class Iso19794p2v2011CountEdge {
    constructor() {
        this.from = 0;
        this.to = 0;
        this.count = 0;
    }
    static read(data, offset) {
        const edge = new Iso19794p2v2011CountEdge();
        edge.from = data.readUInt8(offset);
        offset += 1;
        edge.to = data.readUInt8(offset);
        offset += 1;
        edge.count = data.readUInt8(offset);
        offset += 1;
        return { edge, newOffset: offset };
    }
    write() {
        const buffer = Buffer.alloc(3);
        buffer.writeUInt8(this.from, 0);
        buffer.writeUInt8(this.to, 1);
        buffer.writeUInt8(this.count, 2);
        return buffer;
    }
    validate(minutiaCount) {
        if (this.count === 0) {
            throw new Error('Ridge count must be a non-zero unsigned 8-bit number.');
        }
        if (this.from < 0 || this.from >= minutiaCount) {
            throw new Error('Start of ridge count edge must be a valid minutia offset.');
        }
        if (this.count === 0xFF) {
            if (this.to !== 0xFF) {
                throw new Error('If ridge count is 0xff (placeholder edge), end minutia field must be also 0xff.');
            }
        }
        else {
            if (this.to === 0xFF) {
                throw new Error('If ridge count is less than 0xff (not a placeholder edge), end minutia field must be also less than 0xff.');
            }
            if (this.to < 0 || this.to >= minutiaCount) {
                throw new Error('End of ridge count edge must be a valid minutia offset.');
            }
        }
    }
}
exports.Iso19794p2v2011CountEdge = Iso19794p2v2011CountEdge;
//# sourceMappingURL=Iso19794p2v2011CountEdge.js.map