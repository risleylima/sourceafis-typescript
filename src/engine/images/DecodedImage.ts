// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * Imagem decodificada no formato ARGB
 * Format: 8 bits para alpha (FF = opaco, 00 = transparente)
 * seguido de valores 8-bit para red, green, blue (do bit mais alto para o mais baixo)
 */
export class DecodedImage {
  constructor(
    public width: number,
    public height: number,
    public pixels: number[] // ARGB format
  ) {}
}

