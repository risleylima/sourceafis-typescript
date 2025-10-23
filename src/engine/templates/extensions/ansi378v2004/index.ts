// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Implementation of ANSI 378-2004 template format.
 * The top-level class is Ansi378v2004Template.
 * 
 * @see https://templates.machinezoo.com/ansi378-2004
 */

// Enums
export * from './Ansi378v2004Position';
export * from './Ansi378v2004ScanType';
export * from './Ansi378v2004MinutiaType';
export * from './Ansi378v2004CountType';

// Data classes
export * from './Ansi378v2004Minutia';
export * from './Ansi378v2004CountEdge';
export * from './Ansi378v2004Core';
export * from './Ansi378v2004Delta';
export * from './Ansi378v2004Extension';

// Extension classes
export * from './Ansi378v2004CountExtension';
export * from './Ansi378v2004CoreDeltaExtension';

// Main classes
export * from './Ansi378v2004Fingerprint';
export * from './Ansi378v2004Template';

// Utility (internal use only - not exported to match Java's package-private)
// ValidateAnsi is used internally by other classes

