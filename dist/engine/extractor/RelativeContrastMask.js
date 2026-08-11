"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RelativeContrastMask = void 0;
const BooleanMatrix_1 = require("../primitives/BooleanMatrix");
const Parameters_1 = require("../configuration/Parameters");
const TransparencySink_1 = require("../transparency/TransparencySink");
class RelativeContrastMask {
    static compute(contrast, blocks) {
        const sortedContrast = [];
        for (const block of contrast.size()) {
            sortedContrast.push(contrast.get(block));
        }
        sortedContrast.sort((a, b) => b - a);
        const pixelsPerBlock = blocks.pixels.area() / blocks.primary.blocks.area();
        const sampleCount = Math.min(sortedContrast.length, Math.floor(Parameters_1.Parameters.RELATIVE_CONTRAST_SAMPLE / pixelsPerBlock));
        const consideredBlocks = Math.max(Math.round(sampleCount * Parameters_1.Parameters.RELATIVE_CONTRAST_PERCENTILE), 1);
        const averageContrast = sortedContrast.slice(0, consideredBlocks).reduce((sum, n) => sum + n, 0) /
            consideredBlocks;
        const limit = averageContrast * Parameters_1.Parameters.MIN_RELATIVE_CONTRAST;
        const result = new BooleanMatrix_1.BooleanMatrix(blocks.primary.blocks);
        for (const block of blocks.primary.blocks) {
            if (contrast.get(block) < limit) {
                result.set(block, true);
            }
        }
        TransparencySink_1.TransparencySink.current().log('relative-contrast-mask', result);
        return result;
    }
}
exports.RelativeContrastMask = RelativeContrastMask;
//# sourceMappingURL=RelativeContrastMask.js.map