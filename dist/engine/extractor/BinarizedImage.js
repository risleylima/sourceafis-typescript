"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BinarizedImage = void 0;
const BooleanMatrix_1 = require("../primitives/BooleanMatrix");
const Parameters_1 = require("../configuration/Parameters");
const TransparencySink_1 = require("../transparency/TransparencySink");
const VoteFilter_1 = require("./VoteFilter");
class BinarizedImage {
    static binarize(input, baseline, mask, blocks) {
        const size = input.size();
        const binarized = new BooleanMatrix_1.BooleanMatrix(size);
        for (const block of blocks.primary.blocks) {
            if (mask.get(block)) {
                const rect = blocks.primary.block(block);
                for (let y = rect.top(); y < rect.bottom(); y++) {
                    for (let x = rect.left(); x < rect.right(); x++) {
                        if (input.get(x, y) - baseline.get(x, y) > 0) {
                            binarized.set(x, y, true);
                        }
                    }
                }
            }
        }
        TransparencySink_1.TransparencySink.current().log('binarized-image', binarized);
        return binarized;
    }
    static removeCrosses(input) {
        const size = input.size();
        let any = true;
        while (any) {
            any = false;
            for (let y = 0; y < size.y - 1; y++) {
                for (let x = 0; x < size.x - 1; x++) {
                    if ((input.get(x, y) &&
                        input.get(x + 1, y + 1) &&
                        !input.get(x, y + 1) &&
                        !input.get(x + 1, y)) ||
                        (input.get(x, y + 1) &&
                            input.get(x + 1, y) &&
                            !input.get(x, y) &&
                            !input.get(x + 1, y + 1))) {
                        input.set(x, y, false);
                        input.set(x, y + 1, false);
                        input.set(x + 1, y, false);
                        input.set(x + 1, y + 1, false);
                        any = true;
                    }
                }
            }
        }
    }
    static cleanup(binary, mask) {
        const size = binary.size();
        const inverted = new BooleanMatrix_1.BooleanMatrix(binary);
        inverted.invert();
        const islands = VoteFilter_1.VoteFilter.vote(inverted, mask, Parameters_1.Parameters.BINARIZED_VOTE_RADIUS, Parameters_1.Parameters.BINARIZED_VOTE_MAJORITY, Parameters_1.Parameters.BINARIZED_VOTE_BORDER_DISTANCE);
        const holes = VoteFilter_1.VoteFilter.vote(binary, mask, Parameters_1.Parameters.BINARIZED_VOTE_RADIUS, Parameters_1.Parameters.BINARIZED_VOTE_MAJORITY, Parameters_1.Parameters.BINARIZED_VOTE_BORDER_DISTANCE);
        for (let y = 0; y < size.y; y++) {
            for (let x = 0; x < size.x; x++) {
                binary.set(x, y, (binary.get(x, y) && !islands.get(x, y)) || holes.get(x, y));
            }
        }
        BinarizedImage.removeCrosses(binary);
        TransparencySink_1.TransparencySink.current().log('filtered-binary-image', binary);
    }
    static invert(binary, mask) {
        const size = binary.size();
        const inverted = new BooleanMatrix_1.BooleanMatrix(size);
        for (let y = 0; y < size.y; y++) {
            for (let x = 0; x < size.x; x++) {
                inverted.set(x, y, !binary.get(x, y) && mask.get(x, y));
            }
        }
        return inverted;
    }
}
exports.BinarizedImage = BinarizedImage;
//# sourceMappingURL=BinarizedImage.js.map