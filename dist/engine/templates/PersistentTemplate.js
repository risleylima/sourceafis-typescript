"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PersistentTemplate = void 0;
const IntPoint_1 = require("../primitives/IntPoint");
const FloatAngle_1 = require("../primitives/FloatAngle");
const MinutiaType_1 = require("../features/MinutiaType");
const FeatureMinutia_1 = require("../features/FeatureMinutia");
const FeatureTemplate_1 = require("./FeatureTemplate");
const FingerprintCompatibility_1 = require("../../FingerprintCompatibility");
class PersistentTemplate {
    constructor(features) {
        if (!features) {
            this.version = '';
            this.width = 0;
            this.height = 0;
            this.positionsX = [];
            this.positionsY = [];
            this.directions = [];
            this.types = '';
            return;
        }
        this.version = FingerprintCompatibility_1.FingerprintCompatibility.version() + '-java';
        this.width = features.size.x;
        this.height = features.size.y;
        const count = features.minutiae.length;
        this.positionsX = new Array(count);
        this.positionsY = new Array(count);
        this.directions = new Array(count);
        const chars = new Array(count);
        for (let i = 0; i < count; i++) {
            const minutia = features.minutiae[i];
            this.positionsX[i] = minutia.position.x;
            this.positionsY[i] = minutia.position.y;
            this.directions[i] = minutia.direction;
            chars[i] = minutia.type === MinutiaType_1.MinutiaType.BIFURCATION ? 'B' : 'E';
        }
        this.types = chars.join('');
    }
    mutable() {
        const minutiae = [];
        for (let i = 0; i < this.types.length; i++) {
            const type = this.types.charAt(i) === 'B' ? MinutiaType_1.MinutiaType.BIFURCATION : MinutiaType_1.MinutiaType.ENDING;
            minutiae.push(new FeatureMinutia_1.FeatureMinutia(new IntPoint_1.IntPoint(this.positionsX[i], this.positionsY[i]), this.directions[i], type));
        }
        return new FeatureTemplate_1.FeatureTemplate(new IntPoint_1.IntPoint(this.width, this.height), minutiae);
    }
    validate() {
        if (this.positionsX === null || this.positionsX === undefined) {
            throw new Error('Null array of X positions.');
        }
        if (this.positionsY === null || this.positionsY === undefined) {
            throw new Error('Null array of Y positions.');
        }
        if (this.directions === null || this.directions === undefined) {
            throw new Error('Null array of minutia directions.');
        }
        if (this.types === null || this.types === undefined) {
            throw new Error('Null minutia type string.');
        }
        if (this.positionsX.length !== this.types.length ||
            this.positionsY.length !== this.types.length ||
            this.directions.length !== this.types.length) {
            throw new Error('Inconsistent lengths of minutia property arrays.');
        }
        for (let i = 0; i < this.types.length; i++) {
            if (Math.abs(this.positionsX[i]) > 10000 || Math.abs(this.positionsY[i]) > 10000) {
                throw new Error('Minutia position out of range.');
            }
            if (!FloatAngle_1.FloatAngle.normalized(this.directions[i])) {
                throw new Error('Denormalized minutia direction.');
            }
            if (this.types.charAt(i) !== 'E' && this.types.charAt(i) !== 'B') {
                throw new Error('Unknown minutia type.');
            }
        }
    }
}
exports.PersistentTemplate = PersistentTemplate;
//# sourceMappingURL=PersistentTemplate.js.map