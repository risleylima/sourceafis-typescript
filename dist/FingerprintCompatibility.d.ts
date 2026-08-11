import { FingerprintTemplate } from './FingerprintTemplate';
import { TemplateFormat, ExceptionHandler } from './engine/templates/TemplateCodec';
export declare class FingerprintCompatibility {
    private constructor();
    static version(): string;
    static importTemplates(template: Buffer, handler?: ExceptionHandler): FingerprintTemplate[];
    static importTemplate(template: Buffer): FingerprintTemplate;
    static exportTemplates(format: TemplateFormat, ...templates: FingerprintTemplate[]): Buffer;
}
//# sourceMappingURL=FingerprintCompatibility.d.ts.map