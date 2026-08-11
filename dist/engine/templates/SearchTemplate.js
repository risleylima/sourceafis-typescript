"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchTemplate = void 0;
const IntPoint_1 = require("../primitives/IntPoint");
const MemoryEstimates_1 = require("../primitives/MemoryEstimates");
const SearchMinutia_1 = require("../features/SearchMinutia");
const NeighborEdge_1 = require("../features/NeighborEdge");
const FeatureTemplate_1 = require("./FeatureTemplate");
const TransparencySink_1 = require("../transparency/TransparencySink");
class SearchTemplate {
    constructor(features) {
        if (!features) {
            this.width = 1;
            this.height = 1;
            this.minutiae = [];
            this.edges = [];
        }
        else {
            const PRIME = 1610612741;
            this.width = features.size.x;
            this.height = features.size.y;
            this.minutiae = features.minutiae
                .map(m => new SearchMinutia_1.SearchMinutia(m))
                .sort((a, b) => {
                const hashA = ((a.x * PRIME) + a.y) * PRIME;
                const hashB = ((b.x * PRIME) + b.y) * PRIME;
                if (hashA !== hashB)
                    return hashA - hashB;
                if (a.x !== b.x)
                    return a.x - b.x;
                if (a.y !== b.y)
                    return a.y - b.y;
                if (a.direction !== b.direction)
                    return a.direction - b.direction;
                return a.type.localeCompare(b.type);
            });
            TransparencySink_1.TransparencySink.current().logWithSupplier("shuffled-minutiae", () => this.features());
            this.edges = NeighborEdge_1.NeighborEdge.buildTable(this.minutiae);
            TransparencySink_1.TransparencySink.current().logEdgeTable(this.edges);
        }
    }
    features() {
        return new FeatureTemplate_1.FeatureTemplate(new IntPoint_1.IntPoint(this.width, this.height), this.minutiae.map(m => m.feature()));
    }
    memory() {
        return MemoryEstimates_1.MemoryEstimates.object(2 * 2 + 2 * MemoryEstimates_1.MemoryEstimates.REFERENCE, MemoryEstimates_1.MemoryEstimates.REFERENCE)
            + MemoryEstimates_1.MemoryEstimates.array(MemoryEstimates_1.MemoryEstimates.REFERENCE, this.minutiae.length)
            + this.minutiae.length * SearchMinutia_1.SearchMinutia.memory()
            + MemoryEstimates_1.MemoryEstimates.array(MemoryEstimates_1.MemoryEstimates.REFERENCE, this.edges.length)
            + this.edges.reduce((sum, edgeArray) => sum + MemoryEstimates_1.MemoryEstimates.array(MemoryEstimates_1.MemoryEstimates.REFERENCE, edgeArray.length)
                + edgeArray.length * NeighborEdge_1.NeighborEdge.memory(), 0);
    }
}
exports.SearchTemplate = SearchTemplate;
SearchTemplate.EMPTY = new SearchTemplate();
//# sourceMappingURL=SearchTemplate.js.map