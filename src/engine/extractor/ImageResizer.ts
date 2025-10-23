// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { DoubleMatrix } from '../primitives/DoubleMatrix';

export class ImageResizer {
  private static resizeInternal(input: DoubleMatrix, newWidth: number, newHeight: number): DoubleMatrix {
    if (newWidth === input.width && newHeight === input.height) {
      return input;
    }

    const output = new DoubleMatrix(newWidth, newHeight);
    const scaleX = newWidth / input.width;
    const scaleY = newHeight / input.height;
    const descaleX = 1 / scaleX;
    const descaleY = 1 / scaleY;

    for (let y = 0; y < newHeight; y++) {
      const y1 = y * descaleY;
      const y2 = y1 + descaleY;
      const y1i = Math.floor(y1);
      const y2i = Math.min(Math.ceil(y2), input.height);

      for (let x = 0; x < newWidth; x++) {
        const x1 = x * descaleX;
        const x2 = x1 + descaleX;
        const x1i = Math.floor(x1);
        const x2i = Math.min(Math.ceil(x2), input.width);

        let sum = 0;
        for (let oy = y1i; oy < y2i; oy++) {
          const ry = Math.min(oy + 1, y2) - Math.max(oy, y1);
          for (let ox = x1i; ox < x2i; ox++) {
            const rx = Math.min(ox + 1, x2) - Math.max(ox, x1);
            sum += rx * ry * input.get(ox, oy);
          }
        }
        output.set(x, y, sum * (scaleX * scaleY));
      }
    }

    return output;
  }

  static resize(input: DoubleMatrix, dpi: number): DoubleMatrix {
    return ImageResizer.resizeInternal(
      input,
      Math.round((500.0 / dpi) * input.width),
      Math.round((500.0 / dpi) * input.height)
    );
  }
}

