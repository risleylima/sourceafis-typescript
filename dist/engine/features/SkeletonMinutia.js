"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonMinutia = void 0;
class SkeletonMinutia {
    constructor(position) {
        this.ridges = [];
        this.position = position;
    }
    attachStart(ridge) {
        if (!this.ridges.includes(ridge)) {
            this.ridges.push(ridge);
            ridge.start(this);
        }
    }
    detachStart(ridge) {
        const index = this.ridges.indexOf(ridge);
        if (index >= 0) {
            this.ridges.splice(index, 1);
            if (ridge.start() === this) {
                ridge.start(null);
            }
        }
    }
    toString() {
        return `${this.position.toString()}*${this.ridges.length}`;
    }
}
exports.SkeletonMinutia = SkeletonMinutia;
//# sourceMappingURL=SkeletonMinutia.js.map