import { TemplateCodec, TemplateFormat } from '../../src/engine/templates/TemplateCodec';
import { Ansi378v2004Codec } from '../../src/engine/templates/codecs/Ansi378v2004Codec';
import { Ansi378v2009Codec } from '../../src/engine/templates/codecs/Ansi378v2009Codec';
import { Ansi378v2009Am1Codec } from '../../src/engine/templates/codecs/Ansi378v2009Am1Codec';
import { Iso19794p2v2005Codec } from '../../src/engine/templates/codecs/Iso19794p2v2005Codec';
import { Iso19794p2v2011Codec } from '../../src/engine/templates/codecs/Iso19794p2v2011Codec';

/**
 * Testes baseados em TemplateFormatTest.java do fingerprintio-java
 */
describe('TemplateCodec', () => {
  /**
   * Verifica se todos os codecs estão registrados no mapa ALL
   */
  describe('ALL codecs map', () => {
    it('should contain all 5 template formats', () => {
      expect(TemplateCodec.ALL.size).toBe(5);
      
      expect(TemplateCodec.ALL.has(TemplateFormat.ANSI_378_2004)).toBe(true);
      expect(TemplateCodec.ALL.has(TemplateFormat.ANSI_378_2009)).toBe(true);
      expect(TemplateCodec.ALL.has(TemplateFormat.ANSI_378_2009_AM1)).toBe(true);
      expect(TemplateCodec.ALL.has(TemplateFormat.ISO_19794_2_2005)).toBe(true);
      expect(TemplateCodec.ALL.has(TemplateFormat.ISO_19794_2_2011)).toBe(true);
    });

    it('should have correct codec instances', () => {
      expect(TemplateCodec.ALL.get(TemplateFormat.ANSI_378_2004)).toBeInstanceOf(Ansi378v2004Codec);
      expect(TemplateCodec.ALL.get(TemplateFormat.ANSI_378_2009)).toBeInstanceOf(Ansi378v2009Codec);
      expect(TemplateCodec.ALL.get(TemplateFormat.ANSI_378_2009_AM1)).toBeInstanceOf(Ansi378v2009Am1Codec);
      expect(TemplateCodec.ALL.get(TemplateFormat.ISO_19794_2_2005)).toBeInstanceOf(Iso19794p2v2005Codec);
      expect(TemplateCodec.ALL.get(TemplateFormat.ISO_19794_2_2011)).toBeInstanceOf(Iso19794p2v2011Codec);
    });
  });

  /**
   * Teste de formatos disponíveis
   */
  describe('TemplateFormat enum', () => {
    it('should have all 5 formats defined', () => {
      const formats = Object.values(TemplateFormat);
      expect(formats).toContain(TemplateFormat.ANSI_378_2004);
      expect(formats).toContain(TemplateFormat.ANSI_378_2009);
      expect(formats).toContain(TemplateFormat.ANSI_378_2009_AM1);
      expect(formats).toContain(TemplateFormat.ISO_19794_2_2005);
      expect(formats).toContain(TemplateFormat.ISO_19794_2_2011);
    });
  });
});
