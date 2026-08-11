"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iso19794p1v2011ModalityMagic = exports.Iso19794p1v2011Modality = void 0;
var Iso19794p1v2011Modality;
(function (Iso19794p1v2011Modality) {
    Iso19794p1v2011Modality[Iso19794p1v2011Modality["ISO_19794_2"] = 0] = "ISO_19794_2";
    Iso19794p1v2011Modality[Iso19794p1v2011Modality["ISO_19794_3"] = 1] = "ISO_19794_3";
    Iso19794p1v2011Modality[Iso19794p1v2011Modality["ISO_19794_4"] = 2] = "ISO_19794_4";
    Iso19794p1v2011Modality[Iso19794p1v2011Modality["ISO_19794_5"] = 3] = "ISO_19794_5";
    Iso19794p1v2011Modality[Iso19794p1v2011Modality["ISO_19794_6"] = 4] = "ISO_19794_6";
    Iso19794p1v2011Modality[Iso19794p1v2011Modality["ISO_19794_7"] = 5] = "ISO_19794_7";
    Iso19794p1v2011Modality[Iso19794p1v2011Modality["ISO_19794_8"] = 6] = "ISO_19794_8";
    Iso19794p1v2011Modality[Iso19794p1v2011Modality["ISO_19794_9"] = 7] = "ISO_19794_9";
    Iso19794p1v2011Modality[Iso19794p1v2011Modality["ISO_19794_10"] = 8] = "ISO_19794_10";
    Iso19794p1v2011Modality[Iso19794p1v2011Modality["ISO_19794_11"] = 9] = "ISO_19794_11";
    Iso19794p1v2011Modality[Iso19794p1v2011Modality["ISO_19794_13"] = 10] = "ISO_19794_13";
    Iso19794p1v2011Modality[Iso19794p1v2011Modality["ISO_19794_14"] = 11] = "ISO_19794_14";
})(Iso19794p1v2011Modality || (exports.Iso19794p1v2011Modality = Iso19794p1v2011Modality = {}));
exports.Iso19794p1v2011ModalityMagic = new Map([
    [Iso19794p1v2011Modality.ISO_19794_2, Buffer.from('FMR\0', 'ascii')],
    [Iso19794p1v2011Modality.ISO_19794_3, Buffer.from('FSP\0', 'ascii')],
    [Iso19794p1v2011Modality.ISO_19794_4, Buffer.from('FIR\0', 'ascii')],
    [Iso19794p1v2011Modality.ISO_19794_5, Buffer.from('FAC\0', 'ascii')],
    [Iso19794p1v2011Modality.ISO_19794_6, Buffer.from('IIR\0', 'ascii')],
    [Iso19794p1v2011Modality.ISO_19794_7, Buffer.from('SDI\0', 'ascii')],
    [Iso19794p1v2011Modality.ISO_19794_8, Buffer.from('FSK\0', 'ascii')],
    [Iso19794p1v2011Modality.ISO_19794_9, Buffer.from('VIR\0', 'ascii')],
    [Iso19794p1v2011Modality.ISO_19794_10, Buffer.from('HND\0', 'ascii')],
    [Iso19794p1v2011Modality.ISO_19794_11, Buffer.from('SPD\0', 'ascii')],
    [Iso19794p1v2011Modality.ISO_19794_13, Buffer.from('VDI\0', 'ascii')],
    [Iso19794p1v2011Modality.ISO_19794_14, Buffer.from('DNA\0', 'ascii')]
]);
//# sourceMappingURL=Iso19794p1v2011Modality.js.map