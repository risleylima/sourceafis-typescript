// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from '../primitives/IntPoint';
import { MinutiaType } from './MinutiaType';

export class FeatureMinutia {
  constructor(
    public readonly position: IntPoint,
    public readonly direction: number,
    public readonly type: MinutiaType
  ) {}
}

