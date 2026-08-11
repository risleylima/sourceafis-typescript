"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemoryEstimates = void 0;
class MemoryEstimates {
    static detectBitness() {
        return process.arch === 'x64' || process.arch === 'arm64' ? 64 : 32;
    }
    static pad(padding, size) {
        return Math.floor((size + padding - 1) / padding) * padding;
    }
    static padDefault(size) {
        return MemoryEstimates.pad(MemoryEstimates.PADDING, size);
    }
    static object(fields, alignment) {
        return MemoryEstimates.padDefault(MemoryEstimates.pad(alignment, MemoryEstimates.OBJECT_HEADER) + fields);
    }
    static array(component, count) {
        return MemoryEstimates.padDefault(MemoryEstimates.pad(component, MemoryEstimates.ARRAY_HEADER) + component * count);
    }
}
exports.MemoryEstimates = MemoryEstimates;
MemoryEstimates.BITNESS = MemoryEstimates.detectBitness();
MemoryEstimates.REFERENCE = 4;
MemoryEstimates.MARK = MemoryEstimates.BITNESS / 8;
MemoryEstimates.OBJECT_HEADER = MemoryEstimates.MARK + MemoryEstimates.REFERENCE;
MemoryEstimates.PADDING = 8;
MemoryEstimates.ARRAY_HEADER = MemoryEstimates.OBJECT_HEADER + 4;
//# sourceMappingURL=MemoryEstimates.js.map