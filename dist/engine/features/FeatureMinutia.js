"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeatureMinutia = void 0;
const IntPoint_1 = require("../primitives/IntPoint");
class FeatureMinutia {
    constructor(position, direction, type) {
        this.x = position.x;
        this.y = position.y;
        this.direction = direction;
        this.type = type;
    }
    get position() {
        return new IntPoint_1.IntPoint(this.x, this.y);
    }
}
exports.FeatureMinutia = FeatureMinutia;
//# sourceMappingURL=FeatureMinutia.js.map