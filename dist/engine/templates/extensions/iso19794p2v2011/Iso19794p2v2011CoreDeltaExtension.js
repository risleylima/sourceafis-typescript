"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p2v2011CoreDeltaExtension = void 0;
const Iso19794p2v2011Core_1 = require("./Iso19794p2v2011Core");
const Iso19794p2v2011Delta_1 = require("./Iso19794p2v2011Delta");
const Iso19794p2v2011Extension_1 = require("./Iso19794p2v2011Extension");
class Iso19794p2v2011CoreDeltaExtension {
    constructor() {
        this.cores = [];
        this.deltas = [];
    }
    static fromExtension(extensionData) {
        const ext = new Iso19794p2v2011CoreDeltaExtension();
        let offset = 0;
        const coreCount = extensionData.readUInt8(offset);
        offset += 1;
        for (let i = 0; i < coreCount; i++) {
            const { core, newOffset } = Iso19794p2v2011Core_1.Iso19794p2v2011Core.read(extensionData, offset);
            ext.cores.push(core);
            offset = newOffset;
        }
        const deltaCount = extensionData.readUInt8(offset);
        offset += 1;
        for (let i = 0; i < deltaCount; i++) {
            const { delta, newOffset } = Iso19794p2v2011Delta_1.Iso19794p2v2011Delta.read(extensionData, offset);
            ext.deltas.push(delta);
            offset = newOffset;
        }
        if (offset !== extensionData.length) {
            throw new Error('Extra data at the end of core/delta extension.');
        }
        return ext;
    }
    toExtension() {
        const extension = new Iso19794p2v2011Extension_1.Iso19794p2v2011Extension();
        extension.type = Iso19794p2v2011CoreDeltaExtension.IDENTIFIER;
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
exports.Iso19794p2v2011CoreDeltaExtension = Iso19794p2v2011CoreDeltaExtension;
Iso19794p2v2011CoreDeltaExtension.IDENTIFIER = 2;
//# sourceMappingURL=Iso19794p2v2011CoreDeltaExtension.js.map