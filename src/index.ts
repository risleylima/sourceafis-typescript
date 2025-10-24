// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * SourceAFIS para TypeScript
 * 
 * Motor de reconhecimento de impressões digitais que recebe um par de imagens de
 * impressões digitais humanas e retorna seu score de similaridade.
 * Suporta busca 1:N eficiente.
 * 
 * @packageDocumentation
 */

export { FingerprintTemplate } from './FingerprintTemplate';
export { FingerprintMatcher } from './FingerprintMatcher';
export { FingerprintImage } from './FingerprintImage';
export { FingerprintImageOptions } from './FingerprintImageOptions';
export { FingerprintCompatibility } from './FingerprintCompatibility';

// Exportar tipos e enums principais
export { MinutiaType } from './engine/features/MinutiaType';
export { FeatureMinutia } from './engine/features/FeatureMinutia';

// Exportar formatos de template
export { TemplateFormat } from './engine/templates/TemplateCodec';

