"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Probe = void 0;
const SearchTemplate_1 = require("../templates/SearchTemplate");
const IndexedEdge_1 = require("../features/IndexedEdge");
const MemoryEstimates_1 = require("../primitives/MemoryEstimates");
class Probe {
    constructor(template, edgeHash) {
        this.template = template;
        this.hash = edgeHash;
    }
    memory() {
        let hashMemory = 0;
        for (const list of this.hash.values()) {
            hashMemory +=
                MemoryEstimates_1.MemoryEstimates.object(4 + MemoryEstimates_1.MemoryEstimates.REFERENCE, MemoryEstimates_1.MemoryEstimates.REFERENCE) +
                    MemoryEstimates_1.MemoryEstimates.array(MemoryEstimates_1.MemoryEstimates.REFERENCE, Math.max(10, Math.floor(list.length * 1.5))) +
                    list.length * IndexedEdge_1.IndexedEdge.memory();
        }
        return (MemoryEstimates_1.MemoryEstimates.object(2 * MemoryEstimates_1.MemoryEstimates.REFERENCE, MemoryEstimates_1.MemoryEstimates.REFERENCE) +
            this.template.memory() +
            MemoryEstimates_1.MemoryEstimates.object(10 * MemoryEstimates_1.MemoryEstimates.REFERENCE, MemoryEstimates_1.MemoryEstimates.REFERENCE) +
            MemoryEstimates_1.MemoryEstimates.array(4, Math.floor(this.hash.size * 1.5)) +
            MemoryEstimates_1.MemoryEstimates.array(MemoryEstimates_1.MemoryEstimates.REFERENCE, Math.floor(this.hash.size * 1.5)) +
            hashMemory);
    }
}
exports.Probe = Probe;
Probe.NULL = new Probe(SearchTemplate_1.SearchTemplate.EMPTY, new Map());
//# sourceMappingURL=Probe.js.map