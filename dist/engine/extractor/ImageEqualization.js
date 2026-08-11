"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageEqualization = void 0;
const DoubleMatrix_1 = require("../primitives/DoubleMatrix");
const Doubles_1 = require("../primitives/Doubles");
const Parameters_1 = require("../configuration/Parameters");
const TransparencySink_1 = require("../transparency/TransparencySink");
class ImageEqualization {
    static equalize(blocks, image, histogram, blockMask) {
        const rangeMin = -1;
        const rangeMax = 1;
        const rangeSize = rangeMax - rangeMin;
        const widthMax = (rangeSize / 256) * Parameters_1.Parameters.MAX_EQUALIZATION_SCALING;
        const widthMin = (rangeSize / 256) * Parameters_1.Parameters.MIN_EQUALIZATION_SCALING;
        const limitedMin = [];
        const limitedMax = [];
        const dequantized = [];
        for (let i = 0; i < histogram.bins; i++) {
            limitedMin[i] = Math.max(i * widthMin + rangeMin, rangeMax - (histogram.bins - 1 - i) * widthMax);
            limitedMax[i] = Math.min(i * widthMax + rangeMin, rangeMax - (histogram.bins - 1 - i) * widthMin);
            dequantized[i] = i / (histogram.bins - 1);
        }
        const mappings = new Map();
        for (const corner of blocks.secondary.blocks) {
            const mapping = new Array(histogram.bins);
            mappings.set(`${corner.x},${corner.y}`, mapping);
            if (blockMask.get(corner, false) ||
                blockMask.get(corner.x - 1, corner.y, false) ||
                blockMask.get(corner.x, corner.y - 1, false) ||
                blockMask.get(corner.x - 1, corner.y - 1, false)) {
                const step = rangeSize / histogram.sum(corner);
                let top = rangeMin;
                for (let i = 0; i < histogram.bins; i++) {
                    const band = histogram.get(corner, i) * step;
                    let equalized = top + dequantized[i] * band;
                    top += band;
                    if (equalized < limitedMin[i]) {
                        equalized = limitedMin[i];
                    }
                    if (equalized > limitedMax[i]) {
                        equalized = limitedMax[i];
                    }
                    mapping[i] = equalized;
                }
            }
        }
        const result = new DoubleMatrix_1.DoubleMatrix(blocks.pixels);
        for (const block of blocks.primary.blocks) {
            const area = blocks.primary.block(block);
            if (blockMask.get(block)) {
                const topleft = mappings.get(`${block.x},${block.y}`);
                const topright = mappings.get(`${block.x + 1},${block.y}`);
                const bottomleft = mappings.get(`${block.x},${block.y + 1}`);
                const bottomright = mappings.get(`${block.x + 1},${block.y + 1}`);
                for (let y = area.top(); y < area.bottom(); y++) {
                    for (let x = area.left(); x < area.right(); x++) {
                        const depth = histogram.constrain(Math.floor(image.get(x, y) * histogram.bins));
                        const rx = (x - area.x + 0.5) / area.width;
                        const ry = (y - area.y + 0.5) / area.height;
                        result.set(x, y, Doubles_1.Doubles.interpolate(bottomleft[depth], bottomright[depth], topleft[depth], topright[depth], rx, ry));
                    }
                }
            }
            else {
                for (let y = area.top(); y < area.bottom(); y++) {
                    for (let x = area.left(); x < area.right(); x++) {
                        result.set(x, y, -1);
                    }
                }
            }
        }
        TransparencySink_1.TransparencySink.current().log('equalized-image', result);
        return result;
    }
}
exports.ImageEqualization = ImageEqualization;
//# sourceMappingURL=ImageEqualization.js.map