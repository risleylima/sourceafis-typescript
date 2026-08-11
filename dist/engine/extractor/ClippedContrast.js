"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClippedContrast = void 0;
const DoubleMatrix_1 = require("../primitives/DoubleMatrix");
const Parameters_1 = require("../configuration/Parameters");
const TransparencySink_1 = require("../transparency/TransparencySink");
class ClippedContrast {
    static compute(blocks, histogram) {
        const result = new DoubleMatrix_1.DoubleMatrix(blocks.primary.blocks);
        for (const block of blocks.primary.blocks) {
            const volume = histogram.sum(block);
            const clipLimit = Math.round(volume * Parameters_1.Parameters.CLIPPED_CONTRAST);
            let accumulator = 0;
            let lowerBound = histogram.bins - 1;
            for (let i = 0; i < histogram.bins; i++) {
                accumulator += histogram.get(block, i);
                if (accumulator > clipLimit) {
                    lowerBound = i;
                    break;
                }
            }
            accumulator = 0;
            let upperBound = 0;
            for (let i = histogram.bins - 1; i >= 0; i--) {
                accumulator += histogram.get(block, i);
                if (accumulator > clipLimit) {
                    upperBound = i;
                    break;
                }
            }
            result.set(block, (upperBound - lowerBound) * (1.0 / (histogram.bins - 1)));
        }
        TransparencySink_1.TransparencySink.current().log('contrast', result);
        return result;
    }
}
exports.ClippedContrast = ClippedContrast;
//# sourceMappingURL=ClippedContrast.js.map