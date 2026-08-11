import { SearchTemplate } from '../templates/SearchTemplate';
import { PairingGraph } from './PairingGraph';
import { ScoringData } from './ScoringData';
export declare class Scoring {
    static compute(probe: SearchTemplate, candidate: SearchTemplate, pairing: PairingGraph, score: ScoringData): void;
    private static shape;
    private static interpolate;
}
//# sourceMappingURL=Scoring.d.ts.map