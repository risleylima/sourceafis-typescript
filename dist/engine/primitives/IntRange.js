"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntRange = void 0;
class IntRange {
    constructor(start, end) {
        this.start = start;
        this.end = end;
    }
    length() {
        return this.end - this.start;
    }
}
exports.IntRange = IntRange;
IntRange.ZERO = new IntRange(0, 0);
//# sourceMappingURL=IntRange.js.map