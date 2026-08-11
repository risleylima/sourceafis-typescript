export interface CloseableScope {
    close(): void;
}
export declare abstract class AbstractCloseableScope implements CloseableScope {
    private closed;
    close(): void;
    protected abstract onClose(): void;
    protected isClosed(): boolean;
}
//# sourceMappingURL=CloseableScope.d.ts.map