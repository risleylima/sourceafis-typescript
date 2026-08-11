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
exports.PlatformCheck = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
class PlatformCheck {
    static requireNode() {
        const version = process.version;
        const match = version.match(/^v(\d+)\./);
        if (match) {
            const major = parseInt(match[1]);
            if (major < 16) {
                throw new Error(`SourceAFIS TypeScript requires Node.js 16 or higher. Currently running ${version}.`);
            }
        }
    }
    static run() {
    }
    static resource(filename) {
        try {
            const resourcePath = path.join(__dirname, '../../..', filename);
            if (!fs.existsSync(resourcePath)) {
                throw new Error(`SourceAFIS resource not found: ${filename}`);
            }
            return fs.readFileSync(resourcePath);
        }
        catch (error) {
            throw new Error(`Cannot read SourceAFIS resource: ${filename}. ${error}`);
        }
    }
    static hasModule(name) {
        try {
            require.resolve(name);
            return true;
        }
        catch {
            return false;
        }
    }
}
exports.PlatformCheck = PlatformCheck;
(() => {
    PlatformCheck.requireNode();
})();
//# sourceMappingURL=PlatformCheck.js.map