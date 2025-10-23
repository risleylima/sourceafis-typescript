// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

/**
 * CloseableScope interface for resource management
 * Equivalent to Java's CloseableScope
 */
export interface CloseableScope {
  close(): void;
}

/**
 * Abstract base class for CloseableScope implementation
 */
export abstract class AbstractCloseableScope implements CloseableScope {
  private closed = false;

  close(): void {
    if (!this.closed) {
      this.closed = true;
      this.onClose();
    }
  }

  protected abstract onClose(): void;

  protected isClosed(): boolean {
    return this.closed;
  }
}
