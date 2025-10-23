// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { BooleanMatrix } from '../primitives/BooleanMatrix';
import { IntMatrix } from '../primitives/IntMatrix';
import { IntRect } from '../primitives/IntRect';
import { Integers } from '../primitives/Integers';

export class VoteFilter {
  static vote(
    input: BooleanMatrix,
    mask: BooleanMatrix | null,
    radius: number,
    majority: number,
    borderDistance: number
  ): BooleanMatrix {
    const size = input.size();
    const rect = new IntRect(
      borderDistance,
      borderDistance,
      size.x - 2 * borderDistance,
      size.y - 2 * borderDistance
    );
    
    const thresholds: number[] = [];
    for (let i = 0; i <= Integers.sq(2 * radius + 1); i++) {
      thresholds.push(Math.ceil(majority * i));
    }
    
    const counts = new IntMatrix(size);
    const output = new BooleanMatrix(size);
    
    for (let y = rect.top(); y < rect.bottom(); y++) {
      const superTop = y - radius - 1;
      const superBottom = y + radius;
      const yMin = Math.max(0, y - radius);
      const yMax = Math.min(size.y - 1, y + radius);
      const yRange = yMax - yMin + 1;
      
      for (let x = rect.left(); x < rect.right(); x++) {
        if (mask === null || mask.get(x, y)) {
          const left = x > 0 ? counts.get(x - 1, y) : 0;
          const top = y > 0 ? counts.get(x, y - 1) : 0;
          const diagonal = x > 0 && y > 0 ? counts.get(x - 1, y - 1) : 0;
          const xMin = Math.max(0, x - radius);
          const xMax = Math.min(size.x - 1, x + radius);
          
          let ones: number;
          if (left > 0 && top > 0 && diagonal > 0) {
            ones = top + left - diagonal - 1;
            const superLeft = x - radius - 1;
            const superRight = x + radius;
            
            if (superLeft >= 0 && superTop >= 0 && input.get(superLeft, superTop)) {
              ones++;
            }
            if (superLeft >= 0 && superBottom < size.y && input.get(superLeft, superBottom)) {
              ones--;
            }
            if (superRight < size.x && superTop >= 0 && input.get(superRight, superTop)) {
              ones--;
            }
            if (superRight < size.x && superBottom < size.y && input.get(superRight, superBottom)) {
              ones++;
            }
          } else {
            ones = 0;
            for (let ny = yMin; ny <= yMax; ny++) {
              for (let nx = xMin; nx <= xMax; nx++) {
                if (input.get(nx, ny)) {
                  ones++;
                }
              }
            }
          }
          
          counts.set(x, y, ones + 1);
          if (ones >= thresholds[yRange * (xMax - xMin + 1)]) {
            output.set(x, y, true);
          }
        }
      }
    }
    
    return output;
  }
}

