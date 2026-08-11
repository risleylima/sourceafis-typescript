"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ansi378v2009Am1CountExtension = void 0;
const Ansi378v2009Am1CountType_1 = require("./Ansi378v2009Am1CountType");
const Ansi378v2009Am1CountEdge_1 = require("./Ansi378v2009Am1CountEdge");
const Ansi378v2009Am1Extension_1 = require("./Ansi378v2009Am1Extension");
class Ansi378v2009Am1CountExtension {
    constructor() {
        this.type = Ansi378v2009Am1CountType_1.Ansi378v2009Am1CountType.CUSTOM;
        this.edges = [];
    }
    static fromExtension(extensionData, handler) {
        const ext = new Ansi378v2009Am1CountExtension();
        let offset = 0;
        const typeCode = extensionData.readUInt8(offset);
        ext.type = typeCode;
        offset += 1;
        const count = Math.floor((extensionData.length - 1) / 3);
        if (3 * count !== extensionData.length - 1) {
            handler.handle(new Error('Extra misaligned data at the end of ridge count extension.'));
        }
        for (let i = 0; i < count; i++) {
            const { edge, newOffset } = Ansi378v2009Am1CountEdge_1.Ansi378v2009Am1CountEdge.read(extensionData, offset);
            ext.edges.push(edge);
            offset = newOffset;
        }
        return ext;
    }
    toExtension() {
        const extension = new Ansi378v2009Am1Extension_1.Ansi378v2009Am1Extension();
        extension.type = Ansi378v2009Am1CountExtension.IDENTIFIER;
        extension.data = this.toByteArray();
        return extension;
    }
    toByteArray() {
        const buffers = [];
        buffers.push(Buffer.from([this.type]));
        for (const edge of this.edges) {
            buffers.push(edge.write());
        }
        return Buffer.concat(buffers);
    }
    measure() {
        return 4 + 1 + 3 * this.edges.length;
    }
    validate(minutiaCount) {
        if (this.type === null || this.type === undefined) {
            throw new Error('Edge picking method must be non-null.');
        }
        for (const edge of this.edges) {
            edge.validate(minutiaCount);
        }
        if (this.measure() > 0xFFFF) {
            throw new Error('Ridge count extension size must be an unsigned 16-bit number.');
        }
    }
}
exports.Ansi378v2009Am1CountExtension = Ansi378v2009Am1CountExtension;
Ansi378v2009Am1CountExtension.IDENTIFIER = 1;
//# sourceMappingURL=Ansi378v2009Am1CountExtension.js.map