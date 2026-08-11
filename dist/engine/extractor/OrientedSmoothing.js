"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrientedSmoothing = void 0;
const DoubleAngle_1 = require("../primitives/DoubleAngle");
const DoubleMatrix_1 = require("../primitives/DoubleMatrix");
const IntPoint_1 = require("../primitives/IntPoint");
const IntRect_1 = require("../primitives/IntRect");
const Parameters_1 = require("../configuration/Parameters");
const TransparencySink_1 = require("../transparency/TransparencySink");
class OrientedSmoothing {
    static lines(resolution, radius, step) {
        const result = [];
        for (let orientationIndex = 0; orientationIndex < resolution; orientationIndex++) {
            const line = [];
            line.push(IntPoint_1.IntPoint.ZERO);
            const direction = DoubleAngle_1.DoubleAngle.toVector(DoubleAngle_1.DoubleAngle.fromOrientation(DoubleAngle_1.DoubleAngle.bucketCenter(orientationIndex, resolution)));
            for (let r = radius; r >= 0.5; r /= step) {
                const sample = direction.multiply(r).round();
                if (!line.some((p) => p.equals(sample))) {
                    line.push(sample);
                    line.push(sample.negate());
                }
            }
            result.push(line);
        }
        return result;
    }
    static smooth(input, orientation, mask, blocks, angle, lines) {
        const output = new DoubleMatrix_1.DoubleMatrix(input.size());
        for (const block of blocks.primary.blocks) {
            if (mask.get(block)) {
                const line = lines[DoubleAngle_1.DoubleAngle.quantize(DoubleAngle_1.DoubleAngle.add(orientation.get(block), angle), lines.length)];
                for (const linePoint of line) {
                    let target = blocks.primary.block(block);
                    const source = target.move(linePoint).intersect(new IntRect_1.IntRect(blocks.pixels));
                    target = source.move(linePoint.negate());
                    for (let y = target.top(); y < target.bottom(); y++) {
                        for (let x = target.left(); x < target.right(); x++) {
                            output.add(x, y, input.get(x + linePoint.x, y + linePoint.y));
                        }
                    }
                }
                const blockArea = blocks.primary.block(block);
                for (let y = blockArea.top(); y < blockArea.bottom(); y++) {
                    for (let x = blockArea.left(); x < blockArea.right(); x++) {
                        output.multiply(x, y, 1.0 / line.length);
                    }
                }
            }
        }
        return output;
    }
    static parallel(input, orientation, mask, blocks) {
        const lines = OrientedSmoothing.lines(Parameters_1.Parameters.PARALLEL_SMOOTHING_RESOLUTION, Parameters_1.Parameters.PARALLEL_SMOOTHING_RADIUS, Parameters_1.Parameters.PARALLEL_SMOOTHING_STEP);
        const smoothed = OrientedSmoothing.smooth(input, orientation, mask, blocks, 0, lines);
        TransparencySink_1.TransparencySink.current().log('parallel-smoothing', smoothed);
        return smoothed;
    }
    static orthogonal(input, orientation, mask, blocks) {
        const lines = OrientedSmoothing.lines(Parameters_1.Parameters.ORTHOGONAL_SMOOTHING_RESOLUTION, Parameters_1.Parameters.ORTHOGONAL_SMOOTHING_RADIUS, Parameters_1.Parameters.ORTHOGONAL_SMOOTHING_STEP);
        const smoothed = OrientedSmoothing.smooth(input, orientation, mask, blocks, Math.PI, lines);
        TransparencySink_1.TransparencySink.current().log('orthogonal-smoothing', smoothed);
        return smoothed;
    }
}
exports.OrientedSmoothing = OrientedSmoothing;
//# sourceMappingURL=OrientedSmoothing.js.map