"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThreadLocal = void 0;
class ThreadLocal {
    constructor() {
        this.key = Math.random().toString(36).substring(2, 15);
    }
    get() {
        const threadId = this.getThreadId();
        const threadData = ThreadLocal.threadMap.get(threadId);
        return threadData?.get(this.key);
    }
    set(value) {
        const threadId = this.getThreadId();
        if (!ThreadLocal.threadMap.has(threadId)) {
            ThreadLocal.threadMap.set(threadId, new Map());
        }
        ThreadLocal.threadMap.get(threadId).set(this.key, value);
    }
    remove() {
        const threadId = this.getThreadId();
        const threadData = ThreadLocal.threadMap.get(threadId);
        threadData?.delete(this.key);
    }
    getThreadId() {
        return 'main-thread';
    }
    static clear() {
        ThreadLocal.threadMap.clear();
    }
}
exports.ThreadLocal = ThreadLocal;
ThreadLocal.threadMap = new Map();
//# sourceMappingURL=ThreadLocal.js.map