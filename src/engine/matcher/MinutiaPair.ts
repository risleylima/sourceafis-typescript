// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

export class MinutiaPair {
  probe: number = 0;
  candidate: number = 0;
  probeRef: number = 0;
  candidateRef: number = 0;
  distance: number = 0;
  supportingEdges: number = 0;

  toString(): string {
    return `${this.probe}<->${this.candidate} @ ${this.probeRef}<->${this.candidateRef} #${this.supportingEdges}`;
  }
}

