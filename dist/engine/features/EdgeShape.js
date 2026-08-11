"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EdgeShape = void 0;
const Integers_1 = require("../primitives/Integers");
const DoublePoint_1 = require("../primitives/DoublePoint");
const DoubleAngle_1 = require("../primitives/DoubleAngle");
const FloatAngle_1 = require("../primitives/FloatAngle");
class EdgeShape {
    constructor(lengthOrReference, referenceAngleOrNeighbor, neighborAngle) {
        if (typeof lengthOrReference === 'number') {
            this.length = lengthOrReference;
            this.referenceAngle = referenceAngleOrNeighbor;
            this.neighborAngle = neighborAngle;
        }
        else {
            const reference = lengthOrReference;
            const neighbor = referenceAngleOrNeighbor;
            let quadrant = 0;
            let x = neighbor.x - reference.x;
            let y = neighbor.y - reference.y;
            if (y < 0) {
                x = -x;
                y = -y;
                quadrant = FloatAngle_1.FloatAngle.PI;
            }
            if (x < 0) {
                const tmp = -x;
                x = y;
                y = tmp;
                quadrant += FloatAngle_1.FloatAngle.HALF_PI;
            }
            const shift = 32 - Math.clz32((x | y) >>> EdgeShape.POLAR_CACHE_BITS);
            const offset = (y >> shift) * EdgeShape.POLAR_CACHE_RADIUS + (x >> shift);
            this.length = EdgeShape.POLAR_DISTANCE_CACHE[offset] << shift;
            const angle = EdgeShape.POLAR_ANGLE_CACHE[offset] + quadrant;
            this.referenceAngle = FloatAngle_1.FloatAngle.difference(reference.direction, angle);
            this.neighborAngle = FloatAngle_1.FloatAngle.difference(neighbor.direction, FloatAngle_1.FloatAngle.opposite(angle));
        }
    }
}
exports.EdgeShape = EdgeShape;
EdgeShape.POLAR_CACHE_BITS = 8;
EdgeShape.POLAR_CACHE_RADIUS = 1 << EdgeShape.POLAR_CACHE_BITS;
(() => {
    EdgeShape.POLAR_DISTANCE_CACHE = new Int32Array(Integers_1.Integers.sq(EdgeShape.POLAR_CACHE_RADIUS));
    EdgeShape.POLAR_ANGLE_CACHE = new Float32Array(Integers_1.Integers.sq(EdgeShape.POLAR_CACHE_RADIUS));
    for (let y = 0; y < EdgeShape.POLAR_CACHE_RADIUS; y++) {
        for (let x = 0; x < EdgeShape.POLAR_CACHE_RADIUS; x++) {
            const idx = y * EdgeShape.POLAR_CACHE_RADIUS + x;
            EdgeShape.POLAR_DISTANCE_CACHE[idx] = Math.round(Math.sqrt(Integers_1.Integers.sq(x) + Integers_1.Integers.sq(y)));
            if (y > 0 || x > 0) {
                EdgeShape.POLAR_ANGLE_CACHE[idx] = DoubleAngle_1.DoubleAngle.atan(new DoublePoint_1.DoublePoint(x, y));
            }
            else {
                EdgeShape.POLAR_ANGLE_CACHE[idx] = 0;
            }
        }
    }
})();
//# sourceMappingURL=EdgeShape.js.map