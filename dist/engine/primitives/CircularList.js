"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CircularList = void 0;
exports.createCircularList = createCircularList;
const CircularArray_1 = require("./CircularArray");
class CircularList {
    constructor() {
        this.inner = new CircularArray_1.CircularArray(16);
    }
    get length() {
        return this.inner.size;
    }
    set length(value) {
        if (value < this.inner.size) {
            this.inner.remove(value, this.inner.size - value);
        }
    }
    get(index) {
        return this.inner.get(index);
    }
    set(index, value) {
        const previous = this.get(index);
        this.inner.set(index, value);
        return previous;
    }
    push(...items) {
        for (const item of items) {
            this.inner.insert(this.inner.size, 1);
            this.inner.set(this.inner.size - 1, item);
        }
        return this.inner.size;
    }
    pop() {
        if (this.inner.size === 0)
            return undefined;
        const item = this.inner.get(this.inner.size - 1);
        this.inner.remove(this.inner.size - 1, 1);
        return item;
    }
    [Symbol.iterator]() {
        let index = 0;
        const inner = this.inner;
        return {
            next() {
                if (index < inner.size) {
                    return { value: inner.get(index++), done: false };
                }
                return { value: undefined, done: true };
            }
        };
    }
    listIterator(index) {
        const iterator = new ArrayIterator(this);
        if (index !== undefined) {
            iterator.index = index;
        }
        return iterator;
    }
    map(callbackfn, thisArg) {
        const result = [];
        for (let i = 0; i < this.inner.size; i++) {
            result.push(callbackfn.call(thisArg, this.inner.get(i), i, this));
        }
        return result;
    }
    forEach(callbackfn, thisArg) {
        for (let i = 0; i < this.inner.size; i++) {
            callbackfn.call(thisArg, this.inner.get(i), i, this);
        }
    }
    add(item) {
        this.inner.insert(this.inner.size, 1);
        this.inner.set(this.inner.size - 1, item);
        return true;
    }
    addAt(index, item) {
        this.inner.insert(index, 1);
        this.inner.set(index, item);
    }
    addAll(collection) {
        for (const item of collection) {
            this.add(item);
        }
        return collection.length > 0;
    }
    addAllAt(index, collection) {
        this.inner.insert(index, collection.length);
        for (const item of collection) {
            this.inner.set(index, item);
            index++;
        }
        return collection.length > 0;
    }
    remove(index) {
        const result = this.inner.get(index);
        this.inner.remove(index, 1);
        return result;
    }
    removeItem(item) {
        const index = this.indexOf(item);
        if (index >= 0) {
            this.remove(index);
            return true;
        }
        return false;
    }
    contains(item) {
        for (let i = 0; i < this.size(); i++) {
            if (this.objectsEquals(this.get(i), item)) {
                return true;
            }
        }
        return false;
    }
    containsAll(collection) {
        for (const item of collection) {
            if (!this.contains(item)) {
                return false;
            }
        }
        return true;
    }
    removeAll(collection) {
        let changed = false;
        for (const item of collection) {
            changed = this.removeItem(item) || changed;
        }
        return changed;
    }
    retainAll(collection) {
        let changed = false;
        for (let i = this.size() - 1; i >= 0; i--) {
            if (!collection.includes(this.get(i))) {
                this.remove(i);
                changed = true;
            }
        }
        return changed;
    }
    indexOf(item) {
        for (let i = 0; i < this.size(); i++) {
            if (this.objectsEquals(this.get(i), item)) {
                return i;
            }
        }
        return -1;
    }
    lastIndexOf(item) {
        for (let i = this.size() - 1; i >= 0; i--) {
            if (this.objectsEquals(this.get(i), item)) {
                return i;
            }
        }
        return -1;
    }
    clear() {
        this.inner.remove(0, this.inner.size);
    }
    isEmpty() {
        return this.size() === 0;
    }
    size() {
        return this.inner.size;
    }
    equals(obj) {
        if (!(obj instanceof Array || obj instanceof CircularList)) {
            return false;
        }
        const other = obj;
        if (this.size() !== other.length) {
            return false;
        }
        for (let i = 0; i < this.size(); i++) {
            if (!this.objectsEquals(this.get(i), other[i])) {
                return false;
            }
        }
        return true;
    }
    hashCode() {
        let hash = 1;
        for (let i = 0; i < this.size(); i++) {
            hash = 31 * hash + this.objectHashCode(this.inner.get(i));
        }
        return hash;
    }
    toArray() {
        const array = new Array(this.size());
        for (let i = 0; i < this.size(); i++) {
            array[i] = this.get(i);
        }
        return array;
    }
    subList(_fromIndex, _toIndex) {
        throw new Error("UnsupportedOperationException");
    }
    toString() {
        const items = [];
        for (let i = 0; i < this.inner.size; i++) {
            if (i > 0) {
                items.push(", ");
            }
            items.push(String(this.inner.get(i)));
        }
        return `[${items.join('')}]`;
    }
    objectsEquals(a, b) {
        if (a === null && b === null)
            return true;
        if (a === null || b === null)
            return false;
        if (typeof a === 'object' && typeof b === 'object') {
            if (typeof a.equals === 'function') {
                return a.equals(b);
            }
        }
        return a === b;
    }
    objectHashCode(obj) {
        if (obj === null)
            return 0;
        if (typeof obj === 'number') {
            return Math.floor(obj);
        }
        if (typeof obj === 'string') {
            let hash = 0;
            for (let i = 0; i < obj.length; i++) {
                hash = ((hash << 5) - hash + obj.charCodeAt(i)) & 0xffffffff;
            }
            return hash;
        }
        if (typeof obj === 'object' && 'hashCode' in obj) {
            return obj.hashCode();
        }
        return 0;
    }
    static createProxy() {
        const list = new CircularList();
        return new Proxy(list, {
            get(target, prop) {
                if (typeof prop === 'string') {
                    const index = parseInt(prop, 10);
                    if (!isNaN(index) && index >= 0 && index < target.inner.size) {
                        return target.inner.get(index);
                    }
                }
                return target[prop];
            },
            set(target, prop, value) {
                if (typeof prop === 'string') {
                    const index = parseInt(prop, 10);
                    if (!isNaN(index) && index >= 0 && index < target.inner.size) {
                        target.inner.set(index, value);
                        return true;
                    }
                }
                target[prop] = value;
                return true;
            }
        });
    }
}
exports.CircularList = CircularList;
function createCircularList() {
    return CircularList.createProxy();
}
class ArrayIterator {
    constructor(list) {
        this.index = 0;
        this.list = list;
    }
    add(_e) {
        throw new Error("UnsupportedOperationException");
    }
    hasNext() {
        return this.index < this.list.size();
    }
    next() {
        if (this.index >= this.list.size()) {
            throw new Error("NoSuchElementException");
        }
        this.index++;
        return this.list.get(this.index - 1);
    }
    nextIndex() {
        return this.index;
    }
    hasPrevious() {
        return this.index > 0;
    }
    previous() {
        if (this.index <= 0) {
            throw new Error("NoSuchElementException");
        }
        this.index--;
        return this.list.get(this.index);
    }
    previousIndex() {
        return this.index - 1;
    }
    remove() {
        throw new Error("UnsupportedOperationException");
    }
    set(_e) {
        throw new Error("UnsupportedOperationException");
    }
}
//# sourceMappingURL=CircularList.js.map