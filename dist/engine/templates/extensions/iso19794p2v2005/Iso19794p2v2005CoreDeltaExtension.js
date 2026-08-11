"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2005CoreDeltaExtension = void 0;
const Iso19794p2v2005Core_1 = require("./Iso19794p2v2005Core");
const Iso19794p2v2005Delta_1 = require("./Iso19794p2v2005Delta");
const Iso19794p2v2005Extension_1 = require("./Iso19794p2v2005Extension");
class Iso19794p2v2005CoreDeltaExtension {
    constructor() {
        this.cores = [];
        this.deltas = [];
    }
    static fromExtension(extensionData, handler) {
        const ext = new Iso19794p2v2005CoreDeltaExtension();
        let offset = 0;
        const coreCount = extensionData.readUInt8(offset);
        offset += 1;
        for (let i = 0; i < coreCount; i++) {
            const { core, newOffset } = Iso19794p2v2005Core_1.Iso19794p2v2005Core.read(extensionData, offset);
            ext.cores.push(core);
            offset = newOffset;
        }
        const deltaCount = extensionData.readUInt8(offset);
        offset += 1;
        for (let i = 0; i < deltaCount; i++) {
            const { delta, newOffset } = Iso19794p2v2005Delta_1.Iso19794p2v2005Delta.read(extensionData, offset);
            ext.deltas.push(delta);
            offset = newOffset;
        }
        if (offset !== extensionData.length) {
            handler.handle(new Error('Extra data at the end of core/delta extension.'));
        }
        return ext;
    }
    toExtension() {
        const extension = new Iso19794p2v2005Extension_1.Iso19794p2v2005Extension();
        extension.type = Iso19794p2v2005CoreDeltaExtension.IDENTIFIER;
        extension.data = this.toByteArray();
        return extension;
    }
    toByteArray() {
        const buffers = [];
        buffers.push(Buffer.from([this.cores.length]));
        for (const core of this.cores) {
            buffers.push(core.write());
        }
        buffers.push(Buffer.from([this.deltas.length]));
        for (const delta of this.deltas) {
            buffers.push(delta.write());
        }
        return Buffer.concat(buffers);
    }
    measure() {
        let length = 4 + 2;
        for (const core of this.cores) {
            length += core.measure();
        }
        for (const delta of this.deltas) {
            length += delta.measure();
        }
        return length;
    }
    validate(width, height) {
        for (const core of this.cores) {
            core.validate(width, height);
        }
        if (this.cores.length > 15) {
            throw new Error('There can be no more than 15 cores.');
        }
        for (const delta of this.deltas) {
            delta.validate(width, height);
        }
        if (this.deltas.length > 15) {
            throw new Error('There can be no more than 15 deltas.');
        }
    }
}
exports.Iso19794p2v2005CoreDeltaExtension = Iso19794p2v2005CoreDeltaExtension;
Iso19794p2v2005CoreDeltaExtension.IDENTIFIER = 2;
//# sourceMappingURL=Iso19794p2v2005CoreDeltaExtension.js.map