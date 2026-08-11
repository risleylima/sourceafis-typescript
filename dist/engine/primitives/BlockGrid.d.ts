import { IntPoint } from './IntPoint';
import { IntRect } from './IntRect';
export declare class BlockGrid {
    readonly blocks: IntPoint;
    readonly corners: IntPoint;
    readonly x: Int32Array;
    readonly y: Int32Array;
    constructor(size: IntPoint);
    constructor(width: number, height: number);
    corner(atX: number, atY: number): IntPoint;
    corner(at: IntPoint): IntPoint;
    block(atX: number, atY: number): IntRect;
    block(at: IntPoint): IntRect;
}
//# sourceMappingURL=BlockGrid.d.ts.map