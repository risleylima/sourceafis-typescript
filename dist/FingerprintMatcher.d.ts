import { FingerprintTemplate } from './FingerprintTemplate';
export declare class FingerprintMatcher {
    private probe;
    constructor(probe: FingerprintTemplate);
    match(candidate: FingerprintTemplate): number;
    memory(): number;
}
//# sourceMappingURL=FingerprintMatcher.d.ts.map