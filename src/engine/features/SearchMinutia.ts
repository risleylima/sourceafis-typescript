// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from '../primitives/IntPoint';
import { MinutiaType } from './MinutiaType';
import { FeatureMinutia } from './FeatureMinutia';
import { MemoryEstimates } from '../primitives/MemoryEstimates';

export class SearchMinutia {
  public readonly x: number;
  public readonly y: number;
  public readonly direction: number;
  public readonly type: MinutiaType;
  
  constructor(feature: FeatureMinutia) {
    this.x = feature.position.x;
    this.y = feature.position.y;
    this.direction = feature.direction;
    this.type = feature.type;
  }
  
  feature(): FeatureMinutia {
    return new FeatureMinutia(new IntPoint(this.x, this.y), this.direction, this.type);
  }
  
  static memory(): number {
    return MemoryEstimates.object(
      2 * 2 + 4 + MemoryEstimates.REFERENCE, // 2 shorts + float + reference
      MemoryEstimates.REFERENCE
    );
  }
}

