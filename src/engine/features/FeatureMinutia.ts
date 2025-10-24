// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from '../primitives/IntPoint';
import { MinutiaType } from './MinutiaType';

export class FeatureMinutia {
  public readonly x: number;
  public readonly y: number;
  public readonly direction: number; // float em Java
  public readonly type: MinutiaType;
  
  constructor(
    position: IntPoint,
    direction: number,
    type: MinutiaType
  ) {
    this.x = position.x;
    this.y = position.y;
    this.direction = direction;
    this.type = type;
  }
  
  get position(): IntPoint {
    return new IntPoint(this.x, this.y);
  }
}

