// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from '../primitives/IntPoint';
import { FloatAngle } from '../primitives/FloatAngle';
import { MinutiaType } from '../features/MinutiaType';
import { FeatureMinutia } from '../features/FeatureMinutia';
import { FeatureTemplate } from './FeatureTemplate';
import { FingerprintCompatibility } from '../../FingerprintCompatibility';

export class PersistentTemplate {
  version: string;
  width: number;  // short equivalent in TypeScript
  height: number; // short equivalent in TypeScript
  positionsX: number[]; // short[] equivalent in TypeScript
  positionsY: number[]; // short[] equivalent in TypeScript
  directions: number[]; // float[] equivalent in TypeScript
  types: string;

  constructor();
  constructor(features: FeatureTemplate);
  constructor(features?: FeatureTemplate) {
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
    
    this.version = FingerprintCompatibility.version() + '-java';
    this.width = features.size.x;
    this.height = features.size.y;
    
    const count = features.minutiae.length;
    this.positionsX = new Array(count);
    this.positionsY = new Array(count);
    this.directions = new Array(count);
    const chars: string[] = new Array(count);
    
    for (let i = 0; i < count; i++) {
      const minutia = features.minutiae[i];
      this.positionsX[i] = minutia.position.x;
      this.positionsY[i] = minutia.position.y;
      this.directions[i] = minutia.direction;
      chars[i] = minutia.type === MinutiaType.BIFURCATION ? 'B' : 'E';
    }
    
    this.types = chars.join('');
  }
  
  mutable(): FeatureTemplate {
    const minutiae: FeatureMinutia[] = [];
    for (let i = 0; i < this.types.length; i++) {
      const type = this.types.charAt(i) === 'B' ? MinutiaType.BIFURCATION : MinutiaType.ENDING;
      minutiae.push(new FeatureMinutia(
        new IntPoint(this.positionsX[i], this.positionsY[i]),
        this.directions[i],
        type
      ));
    }
    return new FeatureTemplate(new IntPoint(this.width, this.height), minutiae);
  }
  
  validate(): void {
    /*
     * Width and height are informative only. Don't validate them. Ditto for version string.
     */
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
      if (Math.abs(this.positionsX[i]) > 10_000 || Math.abs(this.positionsY[i]) > 10_000) {
        throw new Error('Minutia position out of range.');
      }
      if (!FloatAngle.normalized(this.directions[i])) {
        throw new Error('Denormalized minutia direction.');
      }
      if (this.types.charAt(i) !== 'E' && this.types.charAt(i) !== 'B') {
        throw new Error('Unknown minutia type.');
      }
    }
  }
}

