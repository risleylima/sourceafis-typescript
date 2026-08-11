"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReversedList = exports.ArraySubList = void 0;
class ArraySubList {
    constructor(parent, from, to) {
        this.parent = parent;
        this.from = from;
        this.to = to;
    }
    get length() {
        return this.to - this.from;
    }
    set length(n) {
        if (n === 0) {
            this.parent.splice(this.from, this.to - this.from);
            this.to = this.from;
        }
        else if (n < this.length) {
            const removeCount = this.length - n;
            this.parent.splice(this.from + n, removeCount);
            this.to -= removeCount;
        }
    }
    get(index) {
        this.checkItemIndex(index);
        return this.parent[this.from + index];
    }
    setAt(index, value) {
        this.checkItemIndex(index);
        const old = this.parent[this.from + index];
        this.parent[this.from + index] = value;
        return old;
    }
    splice(index, deleteCount, ...items) {
        const removed = this.parent.splice(this.from + index, deleteCount, ...items);
        this.to += items.length - deleteCount;
        return removed;
    }
    unshift(item) {
        this.parent.splice(this.from, 0, item);
        this.to++;
        return this.length;
    }
    shift() {
        if (this.length === 0)
            return undefined;
        const [item] = this.parent.splice(this.from, 1);
        this.to--;
        return item;
    }
    includes(item) {
        for (let i = this.from; i < this.to; i++) {
            if (this.parent[i] === item)
                return true;
        }
        return false;
    }
    indexOf(item) {
        for (let i = this.from; i < this.to; i++) {
            if (this.parent[i] === item)
                return i - this.from;
        }
        return -1;
    }
    lastIndexOf(item) {
        for (let i = this.to - 1; i >= this.from; i--) {
            if (this.parent[i] === item)
                return i - this.from;
        }
        return -1;
    }
    slice(start, end) {
        return this.parent.slice(this.from + start, this.from + end);
    }
    hashCode() {
        let hash = 1;
        for (let i = this.from; i < this.to; i++) {
            const e = this.parent[i];
            hash = 31 * hash + (e == null ? 0 : typeof e === 'number' ? Math.floor(e) : 0);
        }
        return hash;
    }
    checkItemIndex(index) {
        if (index < 0 || index >= this.length) {
            throw new Error('Index out of bounds');
        }
    }
}
exports.ArraySubList = ArraySubList;
class ReversedList {
    constructor(inner) {
        this.inner = inner;
    }
    get length() {
        return this.size();
    }
    isArrayInner() {
        return Array.isArray(this.inner);
    }
    isArraySubList() {
        return this.inner instanceof ArraySubList;
    }
    checkItemIndex(index) {
        if (index < 0 || index >= this.size()) {
            throw new Error('Index out of bounds');
        }
    }
    checkCursorIndex(index) {
        if (index < 0 || index > this.size()) {
            throw new Error('Index out of bounds');
        }
    }
    get(index) {
        this.checkItemIndex(index);
        const mapped = this.size() - index - 1;
        if (this.isArraySubList()) {
            return this.inner.get(mapped);
        }
        return this.inner[mapped];
    }
    set(index, value) {
        this.checkItemIndex(index);
        const mapped = this.size() - index - 1;
        if (this.isArraySubList()) {
            return this.inner.setAt(mapped, value);
        }
        if (this.isArrayInner()) {
            const oldValue = this.inner[mapped];
            this.inner[mapped] = value;
            return oldValue;
        }
        const oldValue = this.inner[mapped];
        this.inner[mapped] = value;
        return oldValue;
    }
    add(item) {
        if (this.isArrayInner()) {
            this.inner.unshift(item);
        }
        else if (this.isArraySubList()) {
            this.inner.unshift(item);
        }
        else if (typeof this.inner.addAt === 'function') {
            this.inner.addAt(0, item);
        }
        else {
            this.inner.unshift(item);
        }
        return true;
    }
    push(item) {
        this.add(item);
    }
    pop() {
        if (this.size() === 0)
            return undefined;
        return this.remove(this.size() - 1);
    }
    addAt(index, item) {
        this.checkCursorIndex(index);
        const insertAt = this.size() - index;
        if (this.isArrayInner()) {
            this.inner.splice(insertAt, 0, item);
        }
        else if (this.isArraySubList()) {
            this.inner.splice(insertAt, 0, item);
        }
        else if (typeof this.inner.addAt === 'function') {
            this.inner.addAt(insertAt, item);
        }
        else if (typeof this.inner.add === 'function') {
            this.inner.add(insertAt, item);
        }
        else {
            this.inner.splice(insertAt, 0, item);
        }
    }
    addAll(collection) {
        if (collection.length === 0)
            return false;
        const toInsert = new ReversedList(collection.slice()).toArray();
        if (this.isArrayInner()) {
            this.inner.splice(0, 0, ...toInsert);
        }
        else if (this.isArraySubList()) {
            this.inner.splice(0, 0, ...toInsert);
        }
        else {
            for (let i = toInsert.length - 1; i >= 0; i--) {
                this.add(toInsert[i]);
            }
        }
        return true;
    }
    addAllAt(index, collection) {
        this.checkCursorIndex(index);
        if (collection.length === 0)
            return false;
        const toInsert = new ReversedList(collection.slice()).toArray();
        const insertAt = this.size() - index;
        if (this.isArrayInner()) {
            this.inner.splice(insertAt, 0, ...toInsert);
        }
        else if (this.isArraySubList()) {
            this.inner.splice(insertAt, 0, ...toInsert);
        }
        else {
            for (let i = 0; i < toInsert.length; i++) {
                this.addAt(index + i, toInsert[i]);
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
    remove(index) {
        this.checkItemIndex(index);
        const mapped = this.size() - index - 1;
        if (this.isArrayInner()) {
            return this.inner.splice(mapped, 1)[0];
        }
        if (this.isArraySubList()) {
            return this.inner.splice(mapped, 1)[0];
        }
        if (typeof this.inner.remove === 'function') {
            return this.inner.remove(mapped);
        }
        return this.inner.splice(mapped, 1)[0];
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
        if (this.isArraySubList()) {
            return this.inner.includes(item);
        }
        return this.inner.contains ? this.inner.contains(item) : this.inner.includes(item);
    }
    containsAll(collection) {
        for (const item of collection) {
            if (!this.contains(item)) {
                return false;
            }
        }
        return true;
    }
    indexOf(item) {
        let index;
        if (this.isArraySubList()) {
            index = this.inner.lastIndexOf(item);
        }
        else {
            index = this.inner.lastIndexOf(item);
        }
        return index >= 0 ? this.size() - index - 1 : -1;
    }
    lastIndexOf(item) {
        let index;
        if (this.isArraySubList()) {
            index = this.inner.indexOf(item);
        }
        else {
            index = this.inner.indexOf(item);
        }
        return index >= 0 ? this.size() - index - 1 : -1;
    }
    clear() {
        if (this.isArraySubList()) {
            this.inner.length = 0;
        }
        else if (typeof this.inner.clear === 'function') {
            this.inner.clear();
        }
        else {
            this.inner.length = 0;
        }
    }
    isEmpty() {
        return this.size() === 0;
    }
    size() {
        return this.inner.length;
    }
    equals(obj) {
        if (!(obj instanceof Array || obj instanceof ReversedList)) {
            return false;
        }
        const otherLen = obj instanceof ReversedList ? obj.size() : obj.length;
        if (this.size() !== otherLen) {
            return false;
        }
        for (let i = 0; i < this.size(); i++) {
            const otherVal = obj instanceof ReversedList ? obj.get(i) : obj[i];
            if (!this.objectsEquals(this.get(i), otherVal)) {
                return false;
            }
        }
        return true;
    }
    hashCode() {
        if (typeof this.inner.hashCode === 'function') {
            return this.inner.hashCode();
        }
        let hash = 1;
        if (this.isArrayInner()) {
            for (let i = 0; i < this.inner.length; i++) {
                hash = 31 * hash + this.objectHashCode(this.inner[i]);
            }
        }
        return hash;
    }
    listIterator(index) {
        if (index !== undefined && (index < 0 || index > this.size())) {
            throw new Error('Index out of bounds');
        }
        const iterator = new ReversedIterator(this);
        if (index !== undefined) {
            iterator.index = index;
        }
        return iterator;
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
        if (obj === null || obj === undefined)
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
    subList(fromIndex, toIndex) {
        this.checkCursorIndex(fromIndex);
        this.checkCursorIndex(toIndex);
        if (fromIndex > toIndex) {
            throw new Error('Index out of bounds');
        }
        const start = this.size() - toIndex;
        const end = this.size() - fromIndex;
        if (this.isArrayInner()) {
            return new ReversedList(new ArraySubList(this.inner, start, end));
        }
        if (this.isArraySubList()) {
            const sub = this.inner;
            return new ReversedList(new ArraySubList(sub.parent, sub.from + start, sub.from + end));
        }
        if (typeof this.inner.slice === 'function') {
            return new ReversedList(this.inner.slice(start, end));
        }
        throw new Error('UnsupportedOperationException');
    }
    toArray(array) {
        if (array !== undefined) {
            throw new Error('UnsupportedOperationException');
        }
        const result = [];
        for (let i = 0; i < this.size(); i++) {
            result[i] = this.get(i);
        }
        return result;
    }
    [Symbol.iterator]() {
        let index = 0;
        const list = this;
        return {
            next() {
                if (index < list.size()) {
                    const value = list.get(index);
                    index++;
                    return { value, done: false };
                }
                return { value: undefined, done: true };
            }
        };
    }
    toString() {
        const items = [];
        for (let i = 0; i < this.size(); i++) {
            items.push(String(this.get(i)));
        }
        return `[${items.join(', ')}]`;
    }
}
exports.ReversedList = ReversedList;
class ReversedIterator {
    constructor(list) {
        this.index = 0;
        this.list = list;
    }
    add(_e) {
        throw new Error('UnsupportedOperationException');
    }
    hasNext() {
        return this.index < this.list.size();
    }
    next() {
        if (this.index >= this.list.size()) {
            throw new Error('NoSuchElementException');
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
            throw new Error('NoSuchElementException');
        }
        this.index--;
        return this.list.get(this.index);
    }
    previousIndex() {
        return this.index - 1;
    }
    remove() {
        throw new Error('UnsupportedOperationException');
    }
    set(_e) {
        throw new Error('UnsupportedOperationException');
    }
}
//# sourceMappingURL=ReversedList.js.map