import { FingerprintImage } from './FingerprintImage';
import { SearchTemplate } from './engine/templates/SearchTemplate';
export declare class FingerprintTemplate {
    private _inner;
    constructor(image: FingerprintImage);
    constructor(serialized: Buffer);
    constructor(search: SearchTemplate);
    static empty(): FingerprintTemplate;
    toByteArray(): Buffer;
    memory(): number;
    get inner(): SearchTemplate;
}
//# sourceMappingURL=FingerprintTemplate.d.ts.map