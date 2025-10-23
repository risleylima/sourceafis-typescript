// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { EdgeShape } from './EdgeShape';
import { SearchMinutia } from './SearchMinutia';
import { Integers } from '../primitives/Integers';
import { MemoryEstimates } from '../primitives/MemoryEstimates';

export class NeighborEdge extends EdgeShape {
  public readonly neighbor: number;
  
  constructor(minutiae: SearchMinutia[], reference: number, neighbor: number) {
    super(minutiae[reference], minutiae[neighbor]);
    this.neighbor = neighbor;
  }
  
  static buildTable(minutiae: SearchMinutia[]): NeighborEdge[][] {
    const Parameters = require('../configuration/Parameters').Parameters;
    const edges: NeighborEdge[][] = new Array(minutiae.length);
    const star: NeighborEdge[] = [];
    const allSqDistances = new Int32Array(minutiae.length);
    
    for (let reference = 0; reference < edges.length; reference++) {
      const rminutia = minutiae[reference];
      let maxSqDistance = Number.MAX_SAFE_INTEGER;
      
      if (minutiae.length - 1 > Parameters.EDGE_TABLE_NEIGHBORS) {
        for (let neighbor = 0; neighbor < minutiae.length; neighbor++) {
          const nminutia = minutiae[neighbor];
          allSqDistances[neighbor] = 
            Integers.sq(rminutia.x - nminutia.x) + 
            Integers.sq(rminutia.y - nminutia.y);
        }
        const sortedDistances = Array.from(allSqDistances).sort((a, b) => a - b);
        maxSqDistance = sortedDistances[Parameters.EDGE_TABLE_NEIGHBORS];
      }
      
      for (let neighbor = 0; neighbor < minutiae.length; neighbor++) {
        const nminutia = minutiae[neighbor];
        const sqDistance = Integers.sq(rminutia.x - nminutia.x) + Integers.sq(rminutia.y - nminutia.y);
        if (neighbor !== reference && sqDistance <= maxSqDistance) {
          star.push(new NeighborEdge(minutiae, reference, neighbor));
        }
      }
      
      star.sort((a, b) => {
        const lengthCmp = a.length - b.length;
        if (lengthCmp !== 0) return lengthCmp;
        return a.neighbor - b.neighbor;
      });
      
      while (star.length > Parameters.EDGE_TABLE_NEIGHBORS) {
        star.pop();
      }
      
      edges[reference] = [...star];
      star.length = 0;
    }
    
    return edges;
  }
  
  static memory(): number {
    return MemoryEstimates.object(2 * 2 + 2 * 4, 4); // 2 shorts + 2 floats
  }
}

