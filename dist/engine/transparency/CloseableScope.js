"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbstractCloseableScope = void 0;
class AbstractCloseableScope {
    constructor() {
        this.closed = false;
    }
    close() {
        if (!this.closed) {
            this.closed = true;
            this.onClose();
        }
    }
    isClosed() {
        return this.closed;
    }
}
exports.AbstractCloseableScope = AbstractCloseableScope;
//# sourceMappingURL=CloseableScope.js.map