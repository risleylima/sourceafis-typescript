"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SegmentationMask = void 0;
const BooleanMatrix_1 = require("../primitives/BooleanMatrix");
const Parameters_1 = require("../configuration/Parameters");
const TransparencySink_1 = require("../transparency/TransparencySink");
const AbsoluteContrastMask_1 = require("./AbsoluteContrastMask");
const ClippedContrast_1 = require("./ClippedContrast");
const RelativeContrastMask_1 = require("./RelativeContrastMask");
const VoteFilter_1 = require("./VoteFilter");
class SegmentationMask {
    static filter(input) {
        return VoteFilter_1.VoteFilter.vote(input, null, Parameters_1.Parameters.BLOCK_ERRORS_VOTE_RADIUS, Parameters_1.Parameters.BLOCK_ERRORS_VOTE_MAJORITY, Parameters_1.Parameters.BLOCK_ERRORS_VOTE_BORDER_DISTANCE);
    }
    static compute(blocks, histogram) {
        const contrast = ClippedContrast_1.ClippedContrast.compute(blocks, histogram);
        const mask = AbsoluteContrastMask_1.AbsoluteContrastMask.compute(contrast);
        mask.merge(RelativeContrastMask_1.RelativeContrastMask.compute(contrast, blocks));
        TransparencySink_1.TransparencySink.current().log('combined-mask', mask);
        mask.merge(SegmentationMask.filter(mask));
        mask.invert();
        mask.merge(SegmentationMask.filter(mask));
        mask.merge(SegmentationMask.filter(mask));
        mask.merge(VoteFilter_1.VoteFilter.vote(mask, null, Parameters_1.Parameters.MASK_VOTE_RADIUS, Parameters_1.Parameters.MASK_VOTE_MAJORITY, Parameters_1.Parameters.MASK_VOTE_BORDER_DISTANCE));
        TransparencySink_1.TransparencySink.current().log('filtered-mask', mask);
        return mask;
    }
    static pixelwise(mask, blocks) {
        const pixelized = new BooleanMatrix_1.BooleanMatrix(blocks.pixels);
        for (const block of blocks.primary.blocks) {
            if (mask.get(block)) {
                for (const pixel of blocks.primary.block(block)) {
                    pixelized.set(pixel, true);
                }
            }
        }
        TransparencySink_1.TransparencySink.current().log('pixel-mask', pixelized);
        return pixelized;
    }
    static shrink(mask, amount) {
        const size = mask.size();
        const shrunk = new BooleanMatrix_1.BooleanMatrix(size);
        for (let y = amount; y < size.y - amount; y++) {
            for (let x = amount; x < size.x - amount; x++) {
                shrunk.set(x, y, mask.get(x, y - amount) &&
                    mask.get(x, y + amount) &&
                    mask.get(x - amount, y) &&
                    mask.get(x + amount, y));
            }
        }
        return shrunk;
    }
    static inner(outer) {
        const size = outer.size();
        let inner = new BooleanMatrix_1.BooleanMatrix(size);
        for (let y = 1; y < size.y - 1; y++) {
            for (let x = 1; x < size.x - 1; x++) {
                inner.set(x, y, outer.get(x, y));
            }
        }
        if (Parameters_1.Parameters.INNER_MASK_BORDER_DISTANCE >= 1) {
            inner = SegmentationMask.shrink(inner, 1);
        }
        let total = 1;
        for (let step = 1; total + step <= Parameters_1.Parameters.INNER_MASK_BORDER_DISTANCE; step *= 2) {
            inner = SegmentationMask.shrink(inner, step);
            total += step;
        }
        if (total < Parameters_1.Parameters.INNER_MASK_BORDER_DISTANCE) {
            inner = SegmentationMask.shrink(inner, Parameters_1.Parameters.INNER_MASK_BORDER_DISTANCE - total);
        }
        TransparencySink_1.TransparencySink.current().log('inner-mask', inner);
        return inner;
    }
}
exports.SegmentationMask = SegmentationMask;
//# sourceMappingURL=SegmentationMask.js.map