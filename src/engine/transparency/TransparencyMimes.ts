// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Mapeia MIME types para extensões de arquivo
 */
export class TransparencyMimes {
  static suffix(mime: string): string {
    switch (mime) {
      // Primary serialization format
      case 'application/cbor':
        return '.cbor';
      
      // Plain text
      case 'text/plain':
        return '.txt';
      
      // Common serialization formats
      case 'application/json':
        return '.json';
      case 'application/xml':
        return '.xml';
      
      // Image formats
      case 'image/jpeg':
        return '.jpeg';
      case 'image/png':
        return '.png';
      case 'image/bmp':
        return '.bmp';
      case 'image/tiff':
        return '.tiff';
      case 'image/jp2':
        return '.jp2';
      
      // WSQ (custom MIME type)
      case 'image/x-wsq':
        return '.wsq';
      
      // Fallback
      default:
        return '.dat';
    }
  }
}

