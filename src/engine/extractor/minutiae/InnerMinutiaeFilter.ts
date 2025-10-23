// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { FeatureMinutia } from '../../features/FeatureMinutia';
import { BooleanMatrix } from '../../primitives/BooleanMatrix';
import { DoubleAngle } from '../../primitives/DoubleAngle';
import { Parameters } from '../../configuration/Parameters';

export class InnerMinutiaeFilter {
  static apply(minutiae: FeatureMinutia[], mask: BooleanMatrix): void {
    for (let i = minutiae.length - 1; i >= 0; i--) {
      const minutia = minutiae[i];
      const arrow = DoubleAngle.toVector(minutia.direction)
        .multiply(-Parameters.MASK_DISPLACEMENT)
        .round();
      
      if (!mask.get(minutia.position.plus(arrow), false)) {
        minutiae.splice(i, 1);
      }
    }
  }
}

