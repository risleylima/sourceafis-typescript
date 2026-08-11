"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ansi378v2009Am1CoreDeltaExtension = void 0;
const Ansi378v2009Am1Core_1 = require("./Ansi378v2009Am1Core");
const Ansi378v2009Am1Delta_1 = require("./Ansi378v2009Am1Delta");
const Ansi378v2009Am1Extension_1 = require("./Ansi378v2009Am1Extension");
class Ansi378v2009Am1CoreDeltaExtension {
    constructor() {
        this.cores = [];
        this.deltas = [];
    }
    static fromExtension(extensionData, handler) {
        const ext = new Ansi378v2009Am1CoreDeltaExtension();
        let offset = 0;
        const coreInfo = extensionData.readUInt8(offset);
        offset += 1;
        const coreCount = coreInfo & 0x0F;
        const hasCoreAngles = (coreInfo & 0x40) !== 0;
        for (let i = 0; i < coreCount; i++) {
            const { core, newOffset } = Ansi378v2009Am1Core_1.Ansi378v2009Am1Core.read(extensionData, offset, hasCoreAngles);
            ext.cores.push(core);
            offset = newOffset;
        }
        const deltaInfo = extensionData.readUInt8(offset);
        offset += 1;
        const deltaCount = deltaInfo & 0x0F;
        const hasDeltaAngles = (deltaInfo & 0x40) !== 0;
        for (let i = 0; i < deltaCount; i++) {
            const { delta, newOffset } = Ansi378v2009Am1Delta_1.Ansi378v2009Am1Delta.read(extensionData, offset, hasDeltaAngles);
            ext.deltas.push(delta);
            offset = newOffset;
        }
        if (offset !== extensionData.length) {
            handler.handle(new Error('Extra data at the end of core/delta extension.'));
        }
        return ext;
    }
    toExtension() {
        const extension = new Ansi378v2009Am1Extension_1.Ansi378v2009Am1Extension();
        extension.type = Ansi378v2009Am1CoreDeltaExtension.IDENTIFIER;
        extension.data = this.toByteArray();
        return extension;
    }
    toByteArray() {
        const buffers = [];
        const coreInfo = (this.hasCoreAngles() ? 0x40 : 0) | this.cores.length;
        buffers.push(Buffer.from([coreInfo]));
        for (const core of this.cores) {
            buffers.push(core.write());
        }
        const deltaInfo = (this.hasDeltaAngles() ? 0x40 : 0) | this.deltas.length;
        buffers.push(Buffer.from([deltaInfo]));
        for (const delta of this.deltas) {
            buffers.push(delta.write());
        }
        return Buffer.concat(buffers);
    }
    measure() {
        let length = 4 + 2;
        length += 4 * this.cores.length;
        if (this.hasCoreAngles()) {
            length += this.cores.length;
        }
        length += 4 * this.deltas.length;
        if (this.hasDeltaAngles()) {
            length += 3 * this.deltas.length;
        }
        return length;
    }
    validate(width, height) {
        for (const core of this.cores) {
            core.validate(width, height);
        }
        if (this.hasCoreAngles() && this.cores.some(c => c.angle === null)) {
            throw new Error('Inconsistent core angle information. Either all cores should have angle or none should.');
        }
        if (this.cores.length > 15) {
            throw new Error('There can be no more than 15 cores.');
        }
        for (const delta of this.deltas) {
            delta.validate(width, height);
        }
        if (this.hasDeltaAngles() && this.deltas.some(d => d.angles === null)) {
            throw new Error('Inconsistent delta angle information. Either all deltas should have angles or none should.');
        }
        if (this.deltas.length > 15) {
            throw new Error('There can be no more than 15 deltas.');
        }
    }
    hasCoreAngles() {
        for (const core of this.cores) {
            if (core.angle === null) {
                return false;
            }
        }
        return true;
    }
    hasDeltaAngles() {
        for (const delta of this.deltas) {
            if (delta.angles === null) {
                return false;
            }
        }
        return true;
    }
}
exports.Ansi378v2009Am1CoreDeltaExtension = Ansi378v2009Am1CoreDeltaExtension;
Ansi378v2009Am1CoreDeltaExtension.IDENTIFIER = 2;
//# sourceMappingURL=Ansi378v2009Am1CoreDeltaExtension.js.map