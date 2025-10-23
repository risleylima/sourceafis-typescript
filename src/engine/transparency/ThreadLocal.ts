// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * ThreadLocal implementation for TypeScript/Node.js
 * Simulates Java's ThreadLocal behavior
 */
export class ThreadLocal<T> {
  private static readonly threadMap = new Map<string, Map<string, any>>();
  private readonly key: string;

  constructor() {
    this.key = Math.random().toString(36).substring(2, 15);
  }

  get(): T | undefined {
    const threadId = this.getThreadId();
    const threadData = ThreadLocal.threadMap.get(threadId);
    return threadData?.get(this.key);
  }

  set(value: T): void {
    const threadId = this.getThreadId();
    if (!ThreadLocal.threadMap.has(threadId)) {
      ThreadLocal.threadMap.set(threadId, new Map());
    }
    ThreadLocal.threadMap.get(threadId)!.set(this.key, value);
  }

  remove(): void {
    const threadId = this.getThreadId();
    const threadData = ThreadLocal.threadMap.get(threadId);
    threadData?.delete(this.key);
  }

  private getThreadId(): string {
    // In Node.js, we can use process.pid and thread ID if available
    // For now, we'll use a combination of pid and a simple counter
    return `${process.pid}-${Date.now()}`;
  }

  static clear(): void {
    ThreadLocal.threadMap.clear();
  }
}
