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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransparencyZip = void 0;
const fs = __importStar(require("fs"));
const archiver_1 = __importDefault(require("archiver"));
const FingerprintTransparency_1 = require("./FingerprintTransparency");
const TransparencyMimes_1 = require("./TransparencyMimes");
class TransparencyZip extends FingerprintTransparency_1.FingerprintTransparency {
    constructor(outputPath) {
        super();
        this.offset = 0;
        this.output = fs.createWriteStream(outputPath);
        this.archive = (0, archiver_1.default)('zip', { zlib: { level: 9 } });
        this.archive.pipe(this.output);
    }
    accepts(_key) {
        return true;
    }
    take(key, mime, data) {
        this.offset++;
        const filename = `${String(this.offset).padStart(3, '0')}-${key}${TransparencyMimes_1.TransparencyMimes.suffix(mime)}`;
        this.archive.append(data, { name: filename });
    }
    close() {
        this.archive.finalize();
    }
}
exports.TransparencyZip = TransparencyZip;
//# sourceMappingURL=TransparencyZip.js.map