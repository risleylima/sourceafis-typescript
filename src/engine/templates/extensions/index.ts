// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js
// Estrutura reorganizada para seguir EXATAMENTE a hierarquia do fingerprintio-java

/**
 * Template extensions for all supported fingerprint template formats.
 * Each format has its own package with complete implementation.
 */

// ANSI 378-2004
export * from './ansi378v2004';

// ANSI 378-2009
export * from './ansi378v2009';

// ANSI 378-2009 AM1
export * from './ansi378v2009am1';

// ISO 19794-1:2011 Common
export * from './iso19794p1v2011';

// ISO 19794-2:2005
export * from './iso19794p2v2005';

// ISO 19794-2:2011
export * from './iso19794p2v2011';
