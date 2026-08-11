"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlockOrientations = void 0;
const DoubleAngle_1 = require("../primitives/DoubleAngle");
const DoubleMatrix_1 = require("../primitives/DoubleMatrix");
const DoublePointMatrix_1 = require("../primitives/DoublePointMatrix");
const IntRect_1 = require("../primitives/IntRect");
const Parameters_1 = require("../configuration/Parameters");
const TransparencySink_1 = require("../transparency/TransparencySink");
const PixelwiseOrientations_1 = require("./PixelwiseOrientations");
class BlockOrientations {
    static aggregate(orientation, blocks, mask) {
        const sums = new DoublePointMatrix_1.DoublePointMatrix(blocks.primary.blocks);
        for (const block of blocks.primary.blocks) {
            if (mask.get(block)) {
                const area = blocks.primary.block(block);
                for (let y = area.top(); y < area.bottom(); y++) {
                    for (let x = area.left(); x < area.right(); x++) {
                        sums.add(block, orientation.get(x, y));
                    }
                }
            }
        }
        TransparencySink_1.TransparencySink.current().log('block-orientation', sums);
        return sums;
    }
    static smooth(orientation, mask) {
        const size = mask.size();
        const smoothed = new DoublePointMatrix_1.DoublePointMatrix(size);
        for (const block of size) {
            if (mask.get(block)) {
                const neighbors = IntRect_1.IntRect.around(block, Parameters_1.Parameters.ORIENTATION_SMOOTHING_RADIUS)
                    .intersect(new IntRect_1.IntRect(size));
                for (let ny = neighbors.top(); ny < neighbors.bottom(); ny++) {
                    for (let nx = neighbors.left(); nx < neighbors.right(); nx++) {
                        if (mask.get(nx, ny)) {
                            smoothed.add(block, orientation.get(nx, ny));
                        }
                    }
                }
            }
        }
        TransparencySink_1.TransparencySink.current().log('smoothed-orientation', smoothed);
        return smoothed;
    }
    static angles(vectors, mask) {
        const size = mask.size();
        const angles = new DoubleMatrix_1.DoubleMatrix(size);
        for (const block of size) {
            if (mask.get(block)) {
                angles.set(block, DoubleAngle_1.DoubleAngle.atan(vectors.get(block)));
            }
        }
        return angles;
    }
    static compute(image, mask, blocks) {
        const accumulated = PixelwiseOrientations_1.PixelwiseOrientations.compute(image, mask, blocks);
        const byBlock = BlockOrientations.aggregate(accumulated, blocks, mask);
        const smooth = BlockOrientations.smooth(byBlock, mask);
        return BlockOrientations.angles(smooth, mask);
    }
}
exports.BlockOrientations = BlockOrientations;
//# sourceMappingURL=BlockOrientations.js.map