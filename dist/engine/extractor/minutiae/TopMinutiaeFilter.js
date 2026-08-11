"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TopMinutiaeFilter = void 0;
const Parameters_1 = require("../../configuration/Parameters");
class TopMinutiaeFilter {
    static apply(minutiae) {
        if (minutiae.length <= Parameters_1.Parameters.MAX_MINUTIAE) {
            return minutiae;
        }
        const sorted = minutiae
            .map((minutia) => {
            const distances = minutiae
                .map((neighbor) => minutia.position.minus(neighbor.position).lengthSq())
                .sort((a, b) => a - b);
            const neighborDistance = distances.length > Parameters_1.Parameters.SORT_BY_NEIGHBOR
                ? distances[Parameters_1.Parameters.SORT_BY_NEIGHBOR]
                : Number.MAX_SAFE_INTEGER;
            return { minutia, neighborDistance };
        })
            .sort((a, b) => b.neighborDistance - a.neighborDistance)
            .slice(0, Parameters_1.Parameters.MAX_MINUTIAE)
            .map((item) => item.minutia);
        return sorted;
    }
}
exports.TopMinutiaeFilter = TopMinutiaeFilter;
//# sourceMappingURL=TopMinutiaeFilter.js.map