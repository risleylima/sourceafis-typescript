"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MinutiaPairQueue = exports.MatcherThread = void 0;
const MinutiaPairPool_1 = require("./MinutiaPairPool");
const RootList_1 = require("./RootList");
const PairingGraph_1 = require("./PairingGraph");
const ScoringData_1 = require("./ScoringData");
class MinutiaPairQueue {
    constructor() {
        this.items = [];
    }
    add(pair) {
        this.items.push(pair);
        this.items.sort((a, b) => a.distance - b.distance);
    }
    remove() {
        return this.items.shift();
    }
    isEmpty() {
        return this.items.length === 0;
    }
    peek() {
        return this.items[0];
    }
}
exports.MinutiaPairQueue = MinutiaPairQueue;
class MatcherThread {
    constructor() {
        this.pool = new MinutiaPairPool_1.MinutiaPairPool();
        this.roots = new RootList_1.RootList(this.pool);
        this.pairing = new PairingGraph_1.PairingGraph(this.pool);
        this.queue = new MinutiaPairQueue();
        this.score = new ScoringData_1.ScoringData();
    }
    static current() {
        if (!MatcherThread.instance) {
            MatcherThread.instance = new MatcherThread();
        }
        return MatcherThread.instance;
    }
    static kill() {
        MatcherThread.instance = null;
    }
}
exports.MatcherThread = MatcherThread;
MatcherThread.instance = null;
//# sourceMappingURL=MatcherThread.js.map