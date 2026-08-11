"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalHistograms = void 0;
const HistogramCube_1 = require("../primitives/HistogramCube");
const IntPoint_1 = require("../primitives/IntPoint");
const Parameters_1 = require("../configuration/Parameters");
const TransparencySink_1 = require("../transparency/TransparencySink");
class LocalHistograms {
    static create(blocks, image) {
        const histogram = new HistogramCube_1.HistogramCube(blocks.primary.blocks, Parameters_1.Parameters.HISTOGRAM_DEPTH);
        for (const block of blocks.primary.blocks) {
            const area = blocks.primary.block(block);
            for (let y = area.top(); y < area.bottom(); y++) {
                for (let x = area.left(); x < area.right(); x++) {
                    const depth = Math.floor(image.get(x, y) * histogram.bins);
                    histogram.increment(block, histogram.constrain(depth));
                }
            }
        }
        TransparencySink_1.TransparencySink.current().log('histogram', histogram);
        return histogram;
    }
    static smooth(blocks, input) {
        const blocksAround = [
            new IntPoint_1.IntPoint(0, 0),
            new IntPoint_1.IntPoint(-1, 0),
            new IntPoint_1.IntPoint(0, -1),
            new IntPoint_1.IntPoint(-1, -1)
        ];
        const output = new HistogramCube_1.HistogramCube(blocks.secondary.blocks, input.bins);
        for (const corner of blocks.secondary.blocks) {
            for (const relative of blocksAround) {
                const block = corner.plus(relative);
                if (blocks.primary.blocks.contains(block)) {
                    for (let i = 0; i < input.bins; i++) {
                        output.add(corner, i, input.get(block, i));
                    }
                }
            }
        }
        TransparencySink_1.TransparencySink.current().log('smoothed-histogram', output);
        return output;
    }
}
exports.LocalHistograms = LocalHistograms;
//# sourceMappingURL=LocalHistograms.js.map