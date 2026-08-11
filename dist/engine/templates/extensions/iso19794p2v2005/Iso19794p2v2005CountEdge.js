"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2005CountEdge = void 0;
class Iso19794p2v2005CountEdge {
    constructor() {
        this.from = 0;
        this.to = 0;
        this.count = 0;
    }
    static read(data, offset) {
        const edge = new Iso19794p2v2005CountEdge();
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
        if (this.from < 0 || this.from >= minutiaCount) {
            throw new Error('Start of ridge count edge must be a valid minutia offset.');
        }
        if (this.to < 0 || this.to >= minutiaCount) {
            throw new Error('End of ridge count edge must be a valid minutia offset or 0 for placeholder.');
        }
        if (this.count < 0 || this.count > 255) {
            throw new Error('Ridge count must be an unsigned 8-bit number or 0 for placeholder.');
        }
    }
}
exports.Iso19794p2v2005CountEdge = Iso19794p2v2005CountEdge;
//# sourceMappingURL=Iso19794p2v2005CountEdge.js.map