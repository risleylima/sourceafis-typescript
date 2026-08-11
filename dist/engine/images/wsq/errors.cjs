
class WsqDecodeError extends Error {
  constructor(message, { offset } = {}) {
    super(message);
    this.name = 'WsqDecodeError';
    this.offset = offset ?? null;
  }
}
module.exports = { WsqDecodeError };
