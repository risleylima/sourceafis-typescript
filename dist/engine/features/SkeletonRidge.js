"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonRidge = void 0;
const DoubleAngle_1 = require("../primitives/DoubleAngle");
const ReversedList_1 = require("../primitives/ReversedList");
const CircularList_1 = require("../primitives/CircularList");
class SkeletonRidge {
    constructor(reversed) {
        this.startMinutia = null;
        this.endMinutia = null;
        if (reversed) {
            this.points = new ReversedList_1.ReversedList(reversed.points);
            this.reversed = reversed;
        }
        else {
            const circularList = (0, CircularList_1.createCircularList)();
            this.points = circularList;
            this.reversed = new SkeletonRidge(this);
        }
    }
    start(value) {
        if (value === undefined) {
            return this.startMinutia;
        }
        if (this.startMinutia !== value) {
            if (this.startMinutia !== null) {
                const detachFrom = this.startMinutia;
                this.startMinutia = null;
                detachFrom.detachStart(this);
            }
            this.startMinutia = value;
            if (this.startMinutia !== null) {
                this.startMinutia.attachStart(this);
            }
            this.reversed.endMinutia = value;
        }
    }
    end(value) {
        if (value === undefined) {
            return this.endMinutia;
        }
        if (this.endMinutia !== value) {
            this.endMinutia = value;
            this.reversed.start(value);
        }
    }
    detach() {
        this.start(null);
        this.end(null);
    }
    direction() {
        const Parameters = require('../configuration/Parameters').Parameters;
        let first = Parameters.RIDGE_DIRECTION_SKIP;
        let last = Parameters.RIDGE_DIRECTION_SKIP + Parameters.RIDGE_DIRECTION_SAMPLE - 1;
        const size = Array.isArray(this.points) ? this.points.length : this.points.size();
        if (last >= size) {
            const shift = last - size + 1;
            last -= shift;
            first -= shift;
        }
        if (first < 0) {
            first = 0;
        }
        const firstPoint = Array.isArray(this.points) ? this.points[first] : this.points.get(first);
        const lastPoint = Array.isArray(this.points) ? this.points[last] : this.points.get(last);
        const doubleAngle = DoubleAngle_1.DoubleAngle.atan(firstPoint, lastPoint);
        return Math.fround(doubleAngle);
    }
}
exports.SkeletonRidge = SkeletonRidge;
//# sourceMappingURL=SkeletonRidge.js.map