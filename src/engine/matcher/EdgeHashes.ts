// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { EdgeShape } from '../features/EdgeShape';
import { IndexedEdge } from '../features/IndexedEdge';
import { FloatAngle } from '../primitives/FloatAngle';
import { SearchTemplate } from '../templates/SearchTemplate';
import { Parameters } from '../configuration/Parameters';
import { TransparencySink } from '../transparency/TransparencySink';

export class EdgeHashes {
  private static readonly COMPLEMENTARY_MAX_ANGLE_ERROR = FloatAngle.complementary(
    Parameters.MAX_ANGLE_ERROR
  );

  static hash(edge: EdgeShape): number {
    const lengthBin = Math.floor(edge.length / Parameters.MAX_DISTANCE_ERROR);
    const referenceAngleBin = Math.floor(edge.referenceAngle / Parameters.MAX_ANGLE_ERROR);
    const neighborAngleBin = Math.floor(edge.neighborAngle / Parameters.MAX_ANGLE_ERROR);
    return (referenceAngleBin << 24) + (neighborAngleBin << 16) + lengthBin;
  }

  static matching(probe: EdgeShape, candidate: EdgeShape): boolean {
    const lengthDelta = probe.length - candidate.length;
    if (
      lengthDelta >= -Parameters.MAX_DISTANCE_ERROR &&
      lengthDelta <= Parameters.MAX_DISTANCE_ERROR
    ) {
      const referenceDelta = FloatAngle.difference(probe.referenceAngle, candidate.referenceAngle);
      if (
        referenceDelta <= Parameters.MAX_ANGLE_ERROR ||
        referenceDelta >= EdgeHashes.COMPLEMENTARY_MAX_ANGLE_ERROR
      ) {
        const neighborDelta = FloatAngle.difference(probe.neighborAngle, candidate.neighborAngle);
        if (
          neighborDelta <= Parameters.MAX_ANGLE_ERROR ||
          neighborDelta >= EdgeHashes.COMPLEMENTARY_MAX_ANGLE_ERROR
        ) {
          return true;
        }
      }
    }
    return false;
  }

  private static coverage(edge: EdgeShape): number[] {
    const minLengthBin = Math.floor((edge.length - Parameters.MAX_DISTANCE_ERROR) / Parameters.MAX_DISTANCE_ERROR);
    const maxLengthBin = Math.floor((edge.length + Parameters.MAX_DISTANCE_ERROR) / Parameters.MAX_DISTANCE_ERROR);
    const angleBins = Math.ceil((2 * Math.PI) / Parameters.MAX_ANGLE_ERROR);
    const minReferenceBin = Math.floor(
      FloatAngle.difference(edge.referenceAngle, Parameters.MAX_ANGLE_ERROR) /
        Parameters.MAX_ANGLE_ERROR
    );
    const maxReferenceBin = Math.floor(
      FloatAngle.add(edge.referenceAngle, Parameters.MAX_ANGLE_ERROR) / Parameters.MAX_ANGLE_ERROR
    );
    const endReferenceBin = (maxReferenceBin + 1) % angleBins;
    const minNeighborBin = Math.floor(
      FloatAngle.difference(edge.neighborAngle, Parameters.MAX_ANGLE_ERROR) /
        Parameters.MAX_ANGLE_ERROR
    );
    const maxNeighborBin = Math.floor(
      FloatAngle.add(edge.neighborAngle, Parameters.MAX_ANGLE_ERROR) / Parameters.MAX_ANGLE_ERROR
    );
    const endNeighborBin = (maxNeighborBin + 1) % angleBins;
    
    const coverage: number[] = [];
    for (let lengthBin = minLengthBin; lengthBin <= maxLengthBin; lengthBin++) {
      for (
        let referenceBin = minReferenceBin;
        referenceBin !== endReferenceBin;
        referenceBin = (referenceBin + 1) % angleBins
      ) {
        for (
          let neighborBin = minNeighborBin;
          neighborBin !== endNeighborBin;
          neighborBin = (neighborBin + 1) % angleBins
        ) {
          coverage.push((referenceBin << 24) + (neighborBin << 16) + lengthBin);
        }
      }
    }
    return coverage;
  }

  static build(template: SearchTemplate): Map<number, IndexedEdge[]> {
    const map = new Map<number, IndexedEdge[]>();
    
    for (let reference = 0; reference < template.minutiae.length; reference++) {
      for (let neighbor = 0; neighbor < template.minutiae.length; neighbor++) {
        if (reference !== neighbor) {
          const edge = new IndexedEdge(template.minutiae, reference, neighbor);
          for (const hash of EdgeHashes.coverage(edge)) {
            let list = map.get(hash);
            if (!list) {
              list = [];
              map.set(hash, list);
            }
            list.push(edge);
          }
        }
      }
    }
    
    TransparencySink.current().logEdgeHash(map);
    return map;
  }
}


