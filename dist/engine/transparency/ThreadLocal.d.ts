export declare class ThreadLocal<T> {
    private static readonly threadMap;
    private readonly key;
    constructor();
    get(): T | undefined;
    set(value: T): void;
    remove(): void;
    private getThreadId;
    static clear(): void;
}
//# sourceMappingURL=ThreadLocal.d.ts.map