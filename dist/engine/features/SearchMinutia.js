"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchMinutia = void 0;
const IntPoint_1 = require("../primitives/IntPoint");
const FeatureMinutia_1 = require("./FeatureMinutia");
const MemoryEstimates_1 = require("../primitives/MemoryEstimates");
class SearchMinutia {
    constructor(feature) {
        this.x = Math.floor(feature.x);
        this.y = Math.floor(feature.y);
        this.direction = feature.direction;
        this.type = feature.type;
    }
    feature() {
        return new FeatureMinutia_1.FeatureMinutia(new IntPoint_1.IntPoint(this.x, this.y), this.direction, this.type);
    }
    static memory() {
        return MemoryEstimates_1.MemoryEstimates.object(2 * 2 + 4 + MemoryEstimates_1.MemoryEstimates.REFERENCE, MemoryEstimates_1.MemoryEstimates.REFERENCE);
    }
}
exports.SearchMinutia = SearchMinutia;
//# sourceMappingURL=SearchMinutia.js.map