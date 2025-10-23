// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from '../primitives/IntPoint';
import { DpiConverter } from '../primitives/DpiConverter';

/**
 * Template resolution for DPI conversion
 * Package-private class equivalent to Java version
 */
class TemplateResolution {
  dpiX!: number;  // Definitely assigned assertion (equivalent to Java's uninitialized fields)
  dpiY!: number;  // Definitely assigned assertion (equivalent to Java's uninitialized fields)

  decode(x: number, y: number): IntPoint {
    return new IntPoint(DpiConverter.decode(x, this.dpiX), DpiConverter.decode(y, this.dpiY));
  }
}

export { TemplateResolution };

