// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from '../primitives/IntPoint';
import { FeatureMinutia } from '../features/FeatureMinutia';

export class FeatureTemplate {
  constructor(
    public readonly size: IntPoint,
    public readonly minutiae: FeatureMinutia[]
  ) {}
}

