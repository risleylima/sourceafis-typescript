"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MinutiaCloudFilter = void 0;
const Integers_1 = require("../../primitives/Integers");
const Parameters_1 = require("../../configuration/Parameters");
class MinutiaCloudFilter {
    static apply(minutiae) {
        const radiusSq = Integers_1.Integers.sq(Parameters_1.Parameters.MINUTIA_CLOUD_RADIUS);
        const toRemove = minutiae.filter((minutia) => {
            const neighbors = minutiae.filter((neighbor) => neighbor.position.minus(minutia.position).lengthSq() <= radiusSq);
            return Parameters_1.Parameters.MAX_CLOUD_SIZE < neighbors.length - 1;
        });
        for (const minutia of toRemove) {
            const index = minutiae.indexOf(minutia);
            if (index > -1) {
                minutiae.splice(index, 1);
            }
        }
    }
}
exports.MinutiaCloudFilter = MinutiaCloudFilter;
//# sourceMappingURL=MinutiaCloudFilter.js.map