"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InnerMinutiaeFilter = void 0;
const DoubleAngle_1 = require("../../primitives/DoubleAngle");
const Parameters_1 = require("../../configuration/Parameters");
class InnerMinutiaeFilter {
    static apply(minutiae, mask) {
        for (let i = minutiae.length - 1; i >= 0; i--) {
            const minutia = minutiae[i];
            const arrow = DoubleAngle_1.DoubleAngle.toVector(minutia.direction)
                .multiply(-Parameters_1.Parameters.MASK_DISPLACEMENT)
                .round();
            if (!mask.get(minutia.position.plus(arrow), false)) {
                minutiae.splice(i, 1);
            }
        }
    }
}
exports.InnerMinutiaeFilter = InnerMinutiaeFilter;
//# sourceMappingURL=InnerMinutiaeFilter.js.map