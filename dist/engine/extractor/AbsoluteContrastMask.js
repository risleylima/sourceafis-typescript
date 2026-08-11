"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbsoluteContrastMask = void 0;
const BooleanMatrix_1 = require("../primitives/BooleanMatrix");
const Parameters_1 = require("../configuration/Parameters");
const TransparencySink_1 = require("../transparency/TransparencySink");
class AbsoluteContrastMask {
    static compute(contrast) {
        const result = new BooleanMatrix_1.BooleanMatrix(contrast.size());
        for (const block of contrast.size()) {
            if (contrast.get(block) < Parameters_1.Parameters.MIN_ABSOLUTE_CONTRAST) {
                result.set(block, true);
            }
        }
        TransparencySink_1.TransparencySink.current().log('absolute-contrast-mask', result);
        return result;
    }
}
exports.AbsoluteContrastMask = AbsoluteContrastMask;
//# sourceMappingURL=AbsoluteContrastMask.js.map