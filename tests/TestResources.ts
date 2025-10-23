// Part of SourceAFIS for TypeScript: https://sourceafis.machinezoo.com
// Helper para carregar recursos de teste (equivalente a TestResources.java)

import * as fs from 'fs';
import * as path from 'path';

export class TestResources {
  private static load(name: string): Buffer {
    const resourcePath = path.join(__dirname, 'resources/sourceafis', name);
    return fs.readFileSync(resourcePath);
  }

  static png(): Buffer {
    return this.load('probe.png');
  }

  static jpeg(): Buffer {
    return this.load('probe.jpeg');
  }

  static bmp(): Buffer {
    return this.load('probe.bmp');
  }

  static originalWsq(): Buffer {
    return this.load('wsq-original.wsq');
  }

  static convertedWsq(): Buffer {
    return this.load('wsq-converted.png');
  }

  static probe(): Buffer {
    return this.load('probe.png');
  }

  static matching(): Buffer {
    return this.load('matching.png');
  }

  static nonmatching(): Buffer {
    return this.load('nonmatching.png');
  }

  static probeGray(): Buffer {
    return this.load('gray-probe.dat');
  }

  static matchingGray(): Buffer {
    return this.load('gray-matching.dat');
  }

  static nonmatchingGray(): Buffer {
    return this.load('gray-nonmatching.dat');
  }

  static probeIso(): Buffer {
    return this.load('iso-probe.dat');
  }

  static matchingIso(): Buffer {
    return this.load('iso-matching.dat');
  }

  static nonmatchingIso(): Buffer {
    return this.load('iso-nonmatching.dat');
  }
}

