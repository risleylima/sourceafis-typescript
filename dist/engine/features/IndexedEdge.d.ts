import { EdgeShape } from './EdgeShape';
import { SearchMinutia } from './SearchMinutia';
export declare class IndexedEdge extends EdgeShape {
    private readonly _reference;
    private readonly _neighbor;
    constructor(minutiae: SearchMinutia[], reference: number, neighbor: number);
    reference(): number;
    neighbor(): number;
    static memory(): number;
}
//# sourceMappingURL=IndexedEdge.d.ts.map