import { Ansi378v2004Codec } from '../../src/engine/templates/codecs/Ansi378v2004Codec';
import { FeatureTemplate } from '../../src/engine/templates/FeatureTemplate';
import { IntPoint } from '../../src/engine/primitives/IntPoint';
import { ExceptionHandler } from '../../src/engine/templates/TemplateCodec';

describe('Ansi378v2004Codec', () => {
  const codec = new Ansi378v2004Codec();
  
  const propagateHandler: ExceptionHandler = {
    handle: (error: Error) => { throw error; } // Exceptions.propagate()
  };

  /**
   * Testes de validação de formato
   * Nota: Roundtrip e spec samples são testados em FingerprintioConformance.test.ts
   */
  describe('format validation', () => {
    it('should have correct magic number FMR\\0', () => {
      const template = new FeatureTemplate(new IntPoint(100, 100), []);
      const encoded = codec.encode([template]);
      
      const magic = encoded.slice(0, 4).toString('ascii');
      expect(magic).toBe('FMR\0');
    });

    it('should have correct version "020\\0" for ANSI 378-2004', () => {
      const template = new FeatureTemplate(new IntPoint(100, 100), []);
      const encoded = codec.encode([template]);
      
      const version = encoded.slice(4, 8).toString('ascii');
      expect(version).toBe('020\0');
    });
  });

  /**
   * Testes de error handling
   */
  describe('error handling', () => {
    it('should reject invalid format', () => {
      const invalidData = Buffer.from('INVALID DATA');
      expect(() => codec.decode(invalidData, propagateHandler)).toThrow();
    });

    it('should reject empty buffer', () => {
      const emptyData = Buffer.alloc(0);
      expect(() => codec.decode(emptyData, propagateHandler)).toThrow();
    });
  });
});
