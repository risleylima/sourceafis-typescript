// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { BooleanMatrix } from '../../primitives/BooleanMatrix';
import { IntPoint } from '../../primitives/IntPoint';
import { SkeletonType } from '../../features/SkeletonType';
import { Parameters } from '../../configuration/Parameters';
import { TransparencySink } from '../../transparency/TransparencySink';

enum NeighborhoodType {
  SKELETON,
  ENDING,
  REMOVABLE
}

export class BinaryThinning {
  private static neighborhoodTypes(): NeighborhoodType[] {
    const types: NeighborhoodType[] = new Array(256);
    
    for (let mask = 0; mask < 256; mask++) {
      const TL = (mask & 1) !== 0;
      const TC = (mask & 2) !== 0;
      const TR = (mask & 4) !== 0;
      const CL = (mask & 8) !== 0;
      const CR = (mask & 16) !== 0;
      const BL = (mask & 32) !== 0;
      const BC = (mask & 64) !== 0;
      const BR = (mask & 128) !== 0;
      
      const count = mask.toString(2).split('1').length - 1; // Bit count
      const diagonal =
        (!TC && !CL && TL) ||
        (!CL && !BC && BL) ||
        (!BC && !CR && BR) ||
        (!CR && !TC && TR);
      const horizontal = !TC && !BC && (TR || CR || BR) && (TL || CL || BL);
      const vertical = !CL && !CR && (TL || TC || TR) && (BL || BC || BR);
      const end = count === 1;
      
      if (end) {
        types[mask] = NeighborhoodType.ENDING;
      } else if (!diagonal && !horizontal && !vertical) {
        types[mask] = NeighborhoodType.REMOVABLE;
      } else {
        types[mask] = NeighborhoodType.SKELETON;
      }
    }
    
    return types;
  }

  private static isFalseEnding(binary: BooleanMatrix, ending: IntPoint): boolean {
    for (const relativeNeighbor of IntPoint.CORNER_NEIGHBORS) {
      const neighbor = ending.plus(relativeNeighbor);
      if (binary.get(neighbor)) {
        let count = 0;
        for (const relative2 of IntPoint.CORNER_NEIGHBORS) {
          if (binary.get(neighbor.plus(relative2), false)) {
            count++;
          }
        }
        return count > 2;
      }
    }
    return false;
  }

  static thin(input: BooleanMatrix, type: SkeletonType): BooleanMatrix {
    const neighborhoodTypes = BinaryThinning.neighborhoodTypes();
    const size = input.size();
    const partial = new BooleanMatrix(size);
    
    for (let y = 1; y < size.y - 1; y++) {
      for (let x = 1; x < size.x - 1; x++) {
        partial.set(x, y, input.get(x, y));
      }
    }
    
    const thinned = new BooleanMatrix(size);
    let removedAnything = true;
    
    for (
      let i = 0;
      i < Parameters.THINNING_ITERATIONS && removedAnything;
      i++
    ) {
      removedAnything = false;
      
      for (let evenY = 0; evenY < 2; evenY++) {
        for (let evenX = 0; evenX < 2; evenX++) {
          for (let y = 1 + evenY; y < size.y - 1; y += 2) {
            for (let x = 1 + evenX; x < size.x - 1; x += 2) {
              if (
                partial.get(x, y) &&
                !thinned.get(x, y) &&
                !(
                  partial.get(x, y - 1) &&
                  partial.get(x, y + 1) &&
                  partial.get(x - 1, y) &&
                  partial.get(x + 1, y)
                )
              ) {
                const neighbors =
                  (partial.get(x + 1, y + 1) ? 128 : 0) |
                  (partial.get(x, y + 1) ? 64 : 0) |
                  (partial.get(x - 1, y + 1) ? 32 : 0) |
                  (partial.get(x + 1, y) ? 16 : 0) |
                  (partial.get(x - 1, y) ? 8 : 0) |
                  (partial.get(x + 1, y - 1) ? 4 : 0) |
                  (partial.get(x, y - 1) ? 2 : 0) |
                  (partial.get(x - 1, y - 1) ? 1 : 0);
                
                if (
                  neighborhoodTypes[neighbors] === NeighborhoodType.REMOVABLE ||
                  (neighborhoodTypes[neighbors] === NeighborhoodType.ENDING &&
                    BinaryThinning.isFalseEnding(partial, new IntPoint(x, y)))
                ) {
                  removedAnything = true;
                  partial.set(x, y, false);
                } else {
                  thinned.set(x, y, true);
                }
              }
            }
          }
        }
      }
    }
    
    TransparencySink.current().log(type.prefix + 'thinned-skeleton', thinned);
    return thinned;
  }
}

