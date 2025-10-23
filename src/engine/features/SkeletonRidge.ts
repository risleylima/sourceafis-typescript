// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { IntPoint } from '../primitives/IntPoint';
import { DoubleAngle } from '../primitives/DoubleAngle';
import { SkeletonMinutia } from './SkeletonMinutia';
import { ReversedList } from '../primitives/ReversedList';
import { createCircularList } from '../primitives/CircularList';

export class SkeletonRidge {
  public readonly points: IntPoint[] | ReversedList<IntPoint>;
  public readonly reversed: SkeletonRidge;
  private startMinutia: SkeletonMinutia | null = null;
  private endMinutia: SkeletonMinutia | null = null;
  
  constructor(reversed?: SkeletonRidge) {
    if (reversed) {
      this.points = new ReversedList(reversed.points as IntPoint[]);
      this.reversed = reversed;
    } else {
      const circularList: any = createCircularList<IntPoint>();
      this.points = circularList;
      this.reversed = new SkeletonRidge(this);
    }
  }
  
  // Overload para getter/setter
  start(): SkeletonMinutia | null;
  start(value: SkeletonMinutia | null): void;
  start(value?: SkeletonMinutia | null): SkeletonMinutia | null | void {
    if (value === undefined) {
      return this.startMinutia;
    }
    if (this.startMinutia !== value) {
      if (this.startMinutia !== null) {
        const detachFrom = this.startMinutia;
        this.startMinutia = null;
        detachFrom.detachStart(this);
      }
      this.startMinutia = value;
      if (this.startMinutia !== null) {
        this.startMinutia.attachStart(this);
      }
      this.reversed.endMinutia = value;
    }
  }
  
  // Overload para getter/setter
  end(): SkeletonMinutia | null;
  end(value: SkeletonMinutia | null): void;
  end(value?: SkeletonMinutia | null): SkeletonMinutia | null | void {
    if (value === undefined) {
      return this.endMinutia;
    }
    if (this.endMinutia !== value) {
      this.endMinutia = value;
      this.reversed.start(value);
    }
  }
  
  detach(): void {
    this.start(null);
    this.end(null);
  }
  
  direction(): number {
    const Parameters = require('../configuration/Parameters').Parameters;
    let first = Parameters.RIDGE_DIRECTION_SKIP;
    let last = Parameters.RIDGE_DIRECTION_SKIP + Parameters.RIDGE_DIRECTION_SAMPLE - 1;
    
    const pointsArray = Array.isArray(this.points) ? this.points : Array.from(this.points);
    
    if (last >= pointsArray.length) {
      const shift = last - pointsArray.length + 1;
      last -= shift;
      first -= shift;
    }
    if (first < 0) {
      first = 0;
    }
    
    return DoubleAngle.atan(pointsArray[first], pointsArray[last]);
  }
}

