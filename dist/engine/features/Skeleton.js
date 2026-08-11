"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Skeleton = void 0;
const BooleanMatrix_1 = require("../primitives/BooleanMatrix");
class Skeleton {
    constructor(type, size) {
        this.minutiae = [];
        this.type = type;
        this.size = size;
    }
    addMinutia(minutia) {
        this.minutiae.push(minutia);
    }
    removeMinutia(minutia) {
        const index = this.minutiae.indexOf(minutia);
        if (index >= 0) {
            this.minutiae.splice(index, 1);
        }
    }
    shadow() {
        const shadow = new BooleanMatrix_1.BooleanMatrix(this.size);
        for (const minutia of this.minutiae) {
            shadow.set(minutia.position, true);
            for (const ridge of minutia.ridges) {
                const start = ridge.start();
                const end = ridge.end();
                if (start && end && start.position.y <= end.position.y) {
                    const pointsArray = Array.isArray(ridge.points) ? ridge.points : Array.from(ridge.points);
                    for (const point of pointsArray) {
                        shadow.set(point, true);
                    }
                }
            }
        }
        return shadow;
    }
}
exports.Skeleton = Skeleton;
//# sourceMappingURL=Skeleton.js.map