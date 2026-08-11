"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VoteFilter = void 0;
const BooleanMatrix_1 = require("../primitives/BooleanMatrix");
const IntMatrix_1 = require("../primitives/IntMatrix");
const IntRect_1 = require("../primitives/IntRect");
const Integers_1 = require("../primitives/Integers");
class VoteFilter {
    static vote(input, mask, radius, majority, borderDistance) {
        const size = input.size();
        const rect = new IntRect_1.IntRect(borderDistance, borderDistance, size.x - 2 * borderDistance, size.y - 2 * borderDistance);
        const thresholds = [];
        for (let i = 0; i <= Integers_1.Integers.sq(2 * radius + 1); i++) {
            thresholds.push(Math.ceil(majority * i));
        }
        const counts = new IntMatrix_1.IntMatrix(size);
        const output = new BooleanMatrix_1.BooleanMatrix(size);
        for (let y = rect.top(); y < rect.bottom(); y++) {
            const superTop = y - radius - 1;
            const superBottom = y + radius;
            const yMin = Math.max(0, y - radius);
            const yMax = Math.min(size.y - 1, y + radius);
            const yRange = yMax - yMin + 1;
            for (let x = rect.left(); x < rect.right(); x++) {
                if (mask === null || mask.get(x, y)) {
                    const left = x > 0 ? counts.get(x - 1, y) : 0;
                    const top = y > 0 ? counts.get(x, y - 1) : 0;
                    const diagonal = x > 0 && y > 0 ? counts.get(x - 1, y - 1) : 0;
                    const xMin = Math.max(0, x - radius);
                    const xMax = Math.min(size.x - 1, x + radius);
                    let ones;
                    if (left > 0 && top > 0 && diagonal > 0) {
                        ones = top + left - diagonal - 1;
                        const superLeft = x - radius - 1;
                        const superRight = x + radius;
                        if (superLeft >= 0 && superTop >= 0 && input.get(superLeft, superTop)) {
                            ones++;
                        }
                        if (superLeft >= 0 && superBottom < size.y && input.get(superLeft, superBottom)) {
                            ones--;
                        }
                        if (superRight < size.x && superTop >= 0 && input.get(superRight, superTop)) {
                            ones--;
                        }
                        if (superRight < size.x && superBottom < size.y && input.get(superRight, superBottom)) {
                            ones++;
                        }
                    }
                    else {
                        ones = 0;
                        for (let ny = yMin; ny <= yMax; ny++) {
                            for (let nx = xMin; nx <= xMax; nx++) {
                                if (input.get(nx, ny)) {
                                    ones++;
                                }
                            }
                        }
                    }
                    counts.set(x, y, ones + 1);
                    if (ones >= thresholds[yRange * (xMax - xMin + 1)]) {
                        output.set(x, y, true);
                    }
                }
            }
        }
        return output;
    }
}
exports.VoteFilter = VoteFilter;
//# sourceMappingURL=VoteFilter.js.map