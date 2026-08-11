import { SearchTemplate } from '../templates/SearchTemplate';
import { IndexedEdge } from '../features/IndexedEdge';
export declare class Probe {
    static readonly NULL: Probe;
    readonly template: SearchTemplate;
    readonly hash: Map<number, IndexedEdge[]>;
    constructor(template: SearchTemplate, edgeHash: Map<number, IndexedEdge[]>);
    memory(): number;
}
//# sourceMappingURL=Probe.d.ts.map