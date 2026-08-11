"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2005CountExtension = void 0;
const Iso19794p2v2005CountType_1 = require("./Iso19794p2v2005CountType");
const Iso19794p2v2005CountEdge_1 = require("./Iso19794p2v2005CountEdge");
const Iso19794p2v2005Extension_1 = require("./Iso19794p2v2005Extension");
class Iso19794p2v2005CountExtension {
    constructor() {
        this.type = Iso19794p2v2005CountType_1.Iso19794p2v2005CountType.CUSTOM;
        this.edges = [];
    }
    static fromExtension(extensionData, handler) {
        const ext = new Iso19794p2v2005CountExtension();
        let offset = 0;
        const typeCode = extensionData.readUInt8(offset);
        ext.type = typeCode;
        offset += 1;
        const count = Math.floor((extensionData.length - 1) / 3);
        if (3 * count !== extensionData.length - 1) {
            handler.handle(new Error('Extra misaligned data at the end of ridge count extension.'));
        }
        for (let i = 0; i < count; i++) {
            const { edge, newOffset } = Iso19794p2v2005CountEdge_1.Iso19794p2v2005CountEdge.read(extensionData, offset);
            ext.edges.push(edge);
            offset = newOffset;
        }
        return ext;
    }
    toExtension() {
        const extension = new Iso19794p2v2005Extension_1.Iso19794p2v2005Extension();
        extension.type = Iso19794p2v2005CountExtension.IDENTIFIER;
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
exports.Iso19794p2v2005CountExtension = Iso19794p2v2005CountExtension;
Iso19794p2v2005CountExtension.IDENTIFIER = 1;
//# sourceMappingURL=Iso19794p2v2005CountExtension.js.map