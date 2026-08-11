"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ansi378v2009Am1CountEdge = void 0;
class Ansi378v2009Am1CountEdge {
    constructor() {
        this.from = 0;
        this.to = 0;
        this.count = 0;
    }
    static read(data, offset) {
        const edge = new Ansi378v2009Am1CountEdge();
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
            throw new Error('End of ridge count edge must be a valid minutia offset.');
        }
        if (this.count < 0 || this.count > 255) {
            throw new Error('Ridge count must be an unsigned 8-bit number.');
        }
    }
}
exports.Ansi378v2009Am1CountEdge = Ansi378v2009Am1CountEdge;
//# sourceMappingURL=Ansi378v2009Am1CountEdge.js.map