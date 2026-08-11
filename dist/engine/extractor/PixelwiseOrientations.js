"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PixelwiseOrientations = void 0;
const DoubleAngle_1 = require("../primitives/DoubleAngle");
const DoublePoint_1 = require("../primitives/DoublePoint");
const DoublePointMatrix_1 = require("../primitives/DoublePointMatrix");
const Doubles_1 = require("../primitives/Doubles");
const IntPoint_1 = require("../primitives/IntPoint");
const IntRange_1 = require("../primitives/IntRange");
const Parameters_1 = require("../configuration/Parameters");
const TransparencySink_1 = require("../transparency/TransparencySink");
class OrientationRandom {
    constructor() {
        this.state = OrientationRandom.PRIME * OrientationRandom.PRIME * OrientationRandom.PRIME;
    }
    next() {
        this.state *= OrientationRandom.PRIME;
        return ((Number(this.state & OrientationRandom.MASK)) + 0.5) * OrientationRandom.SCALING;
    }
}
OrientationRandom.PRIME = 1610612741n;
OrientationRandom.BITS = 30;
OrientationRandom.MASK = (1n << BigInt(OrientationRandom.BITS)) - 1n;
OrientationRandom.SCALING = 1.0 / (1 << OrientationRandom.BITS);
class PixelwiseOrientations {
    static plan() {
        const random = new OrientationRandom();
        const splits = [];
        for (let i = 0; i < Parameters_1.Parameters.ORIENTATION_SPLIT; i++) {
            const orientations = [];
            for (let j = 0; j < Parameters_1.Parameters.ORIENTATIONS_CHECKED; j++) {
                const sample = {
                    offset: IntPoint_1.IntPoint.ZERO,
                    orientation: DoublePoint_1.DoublePoint.ZERO
                };
                do {
                    const angle = random.next() * Math.PI;
                    const distance = Doubles_1.Doubles.interpolateExponential(Parameters_1.Parameters.MIN_ORIENTATION_RADIUS, Parameters_1.Parameters.MAX_ORIENTATION_RADIUS, random.next());
                    sample.offset = DoubleAngle_1.DoubleAngle.toVector(angle).multiply(distance).round();
                } while (sample.offset.equals(IntPoint_1.IntPoint.ZERO) || sample.offset.y < 0 || orientations.slice(0, j).some(o => o.offset.equals(sample.offset)));
                sample.orientation = DoubleAngle_1.DoubleAngle.toVector(DoubleAngle_1.DoubleAngle.add(DoubleAngle_1.DoubleAngle.toOrientation(DoubleAngle_1.DoubleAngle.atan(sample.offset.toDouble())), Math.PI));
                orientations.push(sample);
            }
            splits.push(orientations);
        }
        return splits;
    }
    static maskRange(mask, y) {
        let first = -1;
        let last = -1;
        for (let x = 0; x < mask.width; x++) {
            if (mask.get(x, y)) {
                last = x;
                if (first < 0) {
                    first = x;
                }
            }
        }
        if (first >= 0) {
            return new IntRange_1.IntRange(first, last + 1);
        }
        else {
            return IntRange_1.IntRange.ZERO;
        }
    }
    static compute(input, mask, blocks) {
        const neighbors = PixelwiseOrientations.plan();
        const orientation = new DoublePointMatrix_1.DoublePointMatrix(input.size());
        for (let blockY = 0; blockY < blocks.primary.blocks.y; blockY++) {
            const maskRange = PixelwiseOrientations.maskRange(mask, blockY);
            if (maskRange.length() > 0) {
                const validXRange = new IntRange_1.IntRange(blocks.primary.block(maskRange.start, blockY).left(), blocks.primary.block(maskRange.end - 1, blockY).right());
                for (let y = blocks.primary.block(0, blockY).top(); y < blocks.primary.block(0, blockY).bottom(); y++) {
                    for (const neighbor of neighbors[y % neighbors.length]) {
                        const radius = Math.max(Math.abs(neighbor.offset.x), Math.abs(neighbor.offset.y));
                        if (y - radius >= 0 && y + radius < input.height) {
                            const xRange = new IntRange_1.IntRange(Math.max(radius, validXRange.start), Math.min(input.width - radius, validXRange.end));
                            for (let x = xRange.start; x < xRange.end; x++) {
                                const before = input.get(x - neighbor.offset.x, y - neighbor.offset.y);
                                const at = input.get(x, y);
                                const after = input.get(x + neighbor.offset.x, y + neighbor.offset.y);
                                const strength = at - Math.max(before, after);
                                if (strength > 0) {
                                    orientation.add(x, y, neighbor.orientation.multiply(strength));
                                }
                            }
                        }
                    }
                }
            }
        }
        TransparencySink_1.TransparencySink.current().log('pixelwise-orientation', orientation);
        return orientation;
    }
}
exports.PixelwiseOrientations = PixelwiseOrientations;
//# sourceMappingURL=PixelwiseOrientations.js.map