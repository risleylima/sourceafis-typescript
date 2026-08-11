"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.FingerprintTemplate = void 0;
const cbor = __importStar(require("cbor"));
const FingerprintImage_1 = require("./FingerprintImage");
const SearchTemplate_1 = require("./engine/templates/SearchTemplate");
const PersistentTemplate_1 = require("./engine/templates/PersistentTemplate");
const MemoryEstimates_1 = require("./engine/primitives/MemoryEstimates");
class FingerprintTemplate {
    constructor(imageOrSerializedOrSearch) {
        this._inner = SearchTemplate_1.SearchTemplate.EMPTY;
        if (imageOrSerializedOrSearch instanceof SearchTemplate_1.SearchTemplate) {
            this._inner = imageOrSerializedOrSearch;
            return;
        }
        const imageOrSerialized = imageOrSerializedOrSearch;
        if (imageOrSerialized instanceof FingerprintImage_1.FingerprintImage) {
            const FeatureExtractor = require('./engine/extractor/FeatureExtractor').FeatureExtractor;
            this._inner = new SearchTemplate_1.SearchTemplate(FeatureExtractor.extract(imageOrSerialized.matrix, imageOrSerialized.dpi));
        }
        else if (imageOrSerialized instanceof Buffer) {
            try {
                const decoded = cbor.decode(imageOrSerialized);
                const persistent = Object.assign(new PersistentTemplate_1.PersistentTemplate(), decoded);
                persistent.validate();
                this._inner = new SearchTemplate_1.SearchTemplate(persistent.mutable());
            }
            catch (error) {
                throw new Error(`Failed to deserialize template: ${error}`);
            }
        }
    }
    static empty() {
        return EMPTY;
    }
    toByteArray() {
        const persistent = new PersistentTemplate_1.PersistentTemplate(this._inner.features());
        return cbor.encode(persistent);
    }
    memory() {
        return MemoryEstimates_1.MemoryEstimates.object(MemoryEstimates_1.MemoryEstimates.REFERENCE + 8, 8) + this._inner.memory();
    }
    get inner() {
        return this._inner;
    }
}
exports.FingerprintTemplate = FingerprintTemplate;
const EMPTY = (() => {
    const instance = Object.create(FingerprintTemplate.prototype);
    instance._inner = SearchTemplate_1.SearchTemplate.EMPTY;
    return instance;
})();
//# sourceMappingURL=FingerprintTemplate.js.map