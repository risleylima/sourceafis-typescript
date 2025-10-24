// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from '../primitives/IntPoint';
import { MinutiaType } from './MinutiaType';
import { FeatureMinutia } from './FeatureMinutia';
import { MemoryEstimates } from '../primitives/MemoryEstimates';

export class SearchMinutia {
  public readonly x: number; // short em Java (mas armazenamos como number)
  public readonly y: number; // short em Java (mas armazenamos como number)
  public readonly direction: number; // float em Java
  public readonly type: MinutiaType;
  
  constructor(feature: FeatureMinutia) {
    // Java faz cast para short: (short)feature.position.x
    // Em TypeScript, garantimos que estão como inteiros
    this.x = Math.floor(feature.x);
    this.y = Math.floor(feature.y);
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

