// Part of SourceAFIS for TypeScript - Port do FingerprintCompatibilityTest.java
// Testes de compatibilidade com templates ISO/ANSI

import { FingerprintTemplate } from '../src/FingerprintTemplate';
import { FingerprintMatcher } from '../src/FingerprintMatcher';
import { FingerprintCompatibility } from '../src/FingerprintCompatibility';
import { TemplateFormat } from '../src/engine/templates/TemplateCodec';
import { TestResources } from './TestResources';
import { FingerprintTemplateTest } from './FingerprintTemplate.test';

describe('FingerprintCompatibility', () => {
  describe('version', () => {
    it('should return valid version string', () => {
      const version = FingerprintCompatibility.version();
      expect(version).toMatch(/^\d+\.\d+\.\d+$/);
    });
  });

  describe('ISO template import/export', () => {
    class RoundtripTemplates {
      extracted: FingerprintTemplate;
      roundtripped: FingerprintTemplate;

      constructor(extracted: FingerprintTemplate, format: TemplateFormat) {
        this.extracted = extracted;
        const exported = FingerprintCompatibility.exportTemplates(format, extracted);
        this.roundtripped = FingerprintCompatibility.importTemplate(exported);
      }
    }

    function match(
      probe: FingerprintTemplate,
      candidate: FingerprintTemplate,
      matching: boolean
    ): void {
      const score = new FingerprintMatcher(probe).match(candidate);
      if (matching) {
        expect(score).toBeGreaterThan(40.0);
      } else {
        expect(score).toBeLessThan(20.0);
      }
    }

    function matchRoundtrip(
      probe: RoundtripTemplates,
      candidate: RoundtripTemplates,
      matching: boolean
    ): void {
      match(probe.extracted, candidate.extracted, matching);
      match(probe.roundtripped, candidate.roundtripped, matching);
      match(probe.extracted, candidate.roundtripped, matching);
    }

    function roundtrip(format: TemplateFormat): void {
      const probe = new RoundtripTemplates(FingerprintTemplateTest.probe(), format);
      const matching = new RoundtripTemplates(FingerprintTemplateTest.matching(), format);
      const nonmatching = new RoundtripTemplates(FingerprintTemplateTest.nonmatching(), format);
      
      matchRoundtrip(probe, matching, true);
      matchRoundtrip(probe, nonmatching, false);
    }

    it('should roundtrip ANSI 378-2004', () => {
      roundtrip(TemplateFormat.ANSI_378_2004);
    });

    it('should roundtrip ANSI 378-2009', () => {
      roundtrip(TemplateFormat.ANSI_378_2009);
    });

    it('should roundtrip ANSI 378-2009 AM1', () => {
      roundtrip(TemplateFormat.ANSI_378_2009_AM1);
    });

    it('should roundtrip ISO 19794-2:2005', () => {
      roundtrip(TemplateFormat.ISO_19794_2_2005);
    });

    it('should roundtrip ISO 19794-2:2011', () => {
      roundtrip(TemplateFormat.ISO_19794_2_2011);
    });
  });
});

// Helpers exportados para outros testes
export class FingerprintCompatibilityTest {
  static probeIso(): FingerprintTemplate {
    return FingerprintCompatibility.importTemplate(TestResources.probeIso());
  }

  static matchingIso(): FingerprintTemplate {
    return FingerprintCompatibility.importTemplate(TestResources.matchingIso());
  }

  static nonmatchingIso(): FingerprintTemplate {
    return FingerprintCompatibility.importTemplate(TestResources.nonmatchingIso());
  }
}

