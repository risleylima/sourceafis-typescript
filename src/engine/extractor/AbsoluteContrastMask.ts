// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { DoubleMatrix } from '../primitives/DoubleMatrix';
import { Parameters } from '../configuration/Parameters';
import { TransparencySink } from '../transparency/TransparencySink';

export class AbsoluteContrastMask {
  static compute(contrast: DoubleMatrix): BooleanMatrix {
    const result = new BooleanMatrix(contrast.size());
    for (const block of contrast.size()) {
      if (contrast.get(block) < Parameters.MIN_ABSOLUTE_CONTRAST) {
        result.set(block, true);
      }
    }
    TransparencySink.current().log('absolute-contrast-mask', result);
    return result;
  }
}

