"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FingerprintCompatibility = void 0;
class FingerprintCompatibility {
    static version() {
        return "1.0.0-typescript";
    }
    static isCompatible(version) {
        return version.startsWith("1.0.0");
    }
    static getVersionInfo() {
        return {
            version: this.version(),
            platform: process.platform,
            nodeVersion: process.version
        };
    }
}
exports.FingerprintCompatibility = FingerprintCompatibility;
//# sourceMappingURL=FingerprintCompatibility.js.map