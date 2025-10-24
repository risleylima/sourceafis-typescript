// Part of SourceAFIS for TypeScript: https://sourceafis.machinezoo.com/typescript
// Port of FingerprintTransparencyTest.java

import { FingerprintTemplate } from '../src/FingerprintTemplate';
import { FingerprintMatcher } from '../src/FingerprintMatcher';
import { FingerprintImage } from '../src/FingerprintImage';
import { FingerprintImageOptions } from '../src/FingerprintImageOptions';
import { FingerprintTransparency } from '../src/engine/transparency/FingerprintTransparency';
import { TransparencySink } from '../src/engine/transparency/TransparencySink';
import { TestResources } from './TestResources';

describe('FingerprintTransparency', () => {
  class TransparencyChecker extends FingerprintTransparency {
    keys: string[] = [];

    accepts(_key: string): boolean {
      return true; // Default behavior (Java doesn't override this)
    }

    take(key: string, mime: string, data: Buffer): void {
      this.keys.push(key);
      // assertThat(key, mime, is(oneOf("application/cbor", "text/plain")));
      expect(['application/cbor', 'text/plain']).toContain(mime);
      // assertThat(key, data.length, greaterThan(0));
      expect(data.length).toBeGreaterThan(0);
    }

    close(): void {
      // Required for try-finally pattern in TypeScript
    }
  }

  function probe(): FingerprintImage {
    return new FingerprintImage(
      TestResources.probe(),
      new FingerprintImageOptions().dpi(500)
    );
  }

  function probeTemplate(): FingerprintTemplate {
    return new FingerprintTemplate(probe());
  }

  function matchingTemplate(): FingerprintTemplate {
    const image = new FingerprintImage(
      TestResources.matching(),
      new FingerprintImageOptions().dpi(500)
    );
    return new FingerprintTemplate(image);
  }

  it('versioned', () => {
    const transparency = new TransparencyChecker();
    const sink = new TransparencySink(transparency);
    try {
      new FingerprintTemplate(probe());
      // assertThat(transparency.keys, hasItem("version"));
      expect(transparency.keys).toContain('version');
    } finally {
      sink.close();
    }
  });

  it('extractor', () => {
    const transparency = new TransparencyChecker();
    const sink = new TransparencySink(transparency);
    try {
      new FingerprintTemplate(probe());
      // assertThat(transparency.keys, is(not(empty())));
      expect(transparency.keys.length).toBeGreaterThan(0);
    } finally {
      sink.close();
    }
  });

  it('matcher', () => {
    const probeT = probeTemplate();
    const matching = matchingTemplate();
    new FingerprintTemplate(probe());
    const transparency = new TransparencyChecker();
    const sink = new TransparencySink(transparency);
    try {
      new FingerprintMatcher(probeT).match(matching);
      // assertThat(transparency.keys, is(not(empty())));
      expect(transparency.keys.length).toBeGreaterThan(0);
    } finally {
      sink.close();
    }
  });

  it('deserialization', () => {
    const serialized = probeTemplate().toByteArray();
    const transparency = new TransparencyChecker();
    const sink = new TransparencySink(transparency);
    try {
      new FingerprintTemplate(serialized);
      // assertThat(transparency.keys, is(not(empty())));
      expect(transparency.keys.length).toBeGreaterThan(0);
    } finally {
      sink.close();
    }
  });

  class TransparencyFilter extends FingerprintTransparency {
    keys: string[] = [];

    accepts(_key: string): boolean {
      return false;
    }

    take(key: string, _mime: string, _data: Buffer): void {
      this.keys.push(key);
    }

    close(): void {
      // Required for try-finally pattern in TypeScript
    }
  }

  it('filtered', () => {
    const transparency = new TransparencyFilter();
    const sink = new TransparencySink(transparency);
    try {
      new FingerprintMatcher(new FingerprintTemplate(probe()))
        .match(matchingTemplate());
      // assertThat(transparency.keys, is(empty()));
      expect(transparency.keys).toHaveLength(0);
    } finally {
      sink.close();
    }
  });
});
