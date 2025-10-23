// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { NeighborEdge } from '../features/NeighborEdge';
import { FloatAngle } from '../primitives/FloatAngle';
import { Parameters } from '../configuration/Parameters';
import { MinutiaPair } from './MinutiaPair';
import { MinutiaPairPool } from './MinutiaPairPool';
import { PairingGraph } from './PairingGraph';

import { MinutiaPairQueue } from './MatcherThread';

export class EdgeSpider {
  private static readonly COMPLEMENTARY_MAX_ANGLE_ERROR = FloatAngle.complementary(
    Parameters.MAX_ANGLE_ERROR
  );

  private static matchPairs(
    pstar: NeighborEdge[],
    cstar: NeighborEdge[],
    pool: MinutiaPairPool
  ): MinutiaPair[] {
    const results: MinutiaPair[] = [];
    let start = 0;
    let end = 0;
    
    for (let cindex = 0; cindex < cstar.length; cindex++) {
      const cedge = cstar[cindex];
      
      while (start < pstar.length && pstar[start].length < cedge.length - Parameters.MAX_DISTANCE_ERROR) {
        start++;
      }
      if (end < start) {
        end = start;
      }
      while (end < pstar.length && pstar[end].length <= cedge.length + Parameters.MAX_DISTANCE_ERROR) {
        end++;
      }
      
      for (let pindex = start; pindex < end; pindex++) {
        const pedge = pstar[pindex];
        const rdiff = FloatAngle.difference(pedge.referenceAngle, cedge.referenceAngle);
        
        if (
          rdiff <= Parameters.MAX_ANGLE_ERROR ||
          rdiff >= EdgeSpider.COMPLEMENTARY_MAX_ANGLE_ERROR
        ) {
          const ndiff = FloatAngle.difference(pedge.neighborAngle, cedge.neighborAngle);
          if (
            ndiff <= Parameters.MAX_ANGLE_ERROR ||
            ndiff >= EdgeSpider.COMPLEMENTARY_MAX_ANGLE_ERROR
          ) {
            const pair = pool.allocate();
            pair.probe = pedge.neighbor;
            pair.candidate = cedge.neighbor;
            pair.distance = cedge.length;
            results.push(pair);
          }
        }
      }
    }
    
    return results;
  }

  private static collectEdges(
    pedges: NeighborEdge[][],
    cedges: NeighborEdge[][],
    pairing: PairingGraph,
    queue: MinutiaPairQueue
  ): void {
    const reference = pairing.tree[pairing.count - 1]!;
    const pstar = pedges[reference.probe];
    const cstar = cedges[reference.candidate];
    
    for (const pair of EdgeSpider.matchPairs(pstar, cstar, pairing.pool)) {
      pair.probeRef = reference.probe;
      pair.candidateRef = reference.candidate;
      
      if (
        pairing.byCandidate[pair.candidate] === null &&
        pairing.byProbe[pair.probe] === null
      ) {
        queue.add(pair);
      } else {
        pairing.supportPair(pair);
      }
    }
  }

  private static skipPaired(pairing: PairingGraph, queue: MinutiaPairQueue): void {
    while (
      !queue.isEmpty() &&
      (pairing.byProbe[queue.peek()!.probe] !== null ||
        pairing.byCandidate[queue.peek()!.candidate] !== null)
    ) {
      pairing.supportPair(queue.remove()!);
    }
  }

  static crawl(
    pedges: NeighborEdge[][],
    cedges: NeighborEdge[][],
    pairing: PairingGraph,
    root: MinutiaPair,
    queue: MinutiaPairQueue
  ): void {
    queue.add(root);
    
    do {
      pairing.addPair(queue.remove()!);
      EdgeSpider.collectEdges(pedges, cedges, pairing, queue);
      EdgeSpider.skipPaired(pairing, queue);
    } while (!queue.isEmpty());
  }
}

