import { EdgeShape } from './EdgeShape';
import { SearchMinutia } from './SearchMinutia';
export declare class NeighborEdge extends EdgeShape {
    readonly neighbor: number;
    constructor(minutiae: SearchMinutia[], reference: number, neighbor: number);
    static buildTable(minutiae: SearchMinutia[]): NeighborEdge[][];
    static memory(): number;
}
//# sourceMappingURL=NeighborEdge.d.ts.map