"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CircularArray = void 0;
class CircularArray {
    constructor(capacity) {
        this.head = 0;
        this.size = 0;
        this.array = new Array(capacity).fill(null);
    }
    validateItemIndex(index) {
        if (index < 0 || index >= this.size) {
            throw new Error('Index out of bounds');
        }
    }
    validateCursorIndex(index) {
        if (index < 0 || index > this.size) {
            throw new Error('Index out of bounds');
        }
    }
    location(index) {
        return this.head + index < this.array.length
            ? this.head + index
            : this.head + index - this.array.length;
    }
    enlarge() {
        const enlarged = new Array(2 * this.array.length).fill(null);
        for (let i = 0; i < this.size; i++) {
            enlarged[i] = this.array[this.location(i)];
        }
        this.array = enlarged;
        this.head = 0;
    }
    get(index) {
        this.validateItemIndex(index);
        return this.array[this.location(index)];
    }
    set(index, item) {
        this.validateItemIndex(index);
        this.array[this.location(index)] = item;
    }
    move(from, to, length) {
        if (from < to) {
            for (let i = length - 1; i >= 0; i--) {
                this.set(to + i, this.get(from + i));
            }
        }
        else if (from > to) {
            for (let i = 0; i < length; i++) {
                this.set(to + i, this.get(from + i));
            }
        }
    }
    insert(index, amount) {
        this.validateCursorIndex(index);
        if (amount < 0) {
            throw new Error('Amount cannot be negative');
        }
        while (this.size + amount > this.array.length) {
            this.enlarge();
        }
        if (2 * index >= this.size) {
            this.size += amount;
            this.move(index, index + amount, this.size - amount - index);
        }
        else {
            this.head -= amount;
            this.size += amount;
            if (this.head < 0) {
                this.head += this.array.length;
            }
            this.move(amount, 0, index);
        }
        for (let i = 0; i < amount; i++) {
            this.set(index + i, null);
        }
    }
    remove(index, amount) {
        this.validateCursorIndex(index);
        if (amount < 0) {
            throw new Error('Amount cannot be negative');
        }
        this.validateCursorIndex(index + amount);
        if (2 * index >= this.size - amount) {
            this.move(index + amount, index, this.size - amount - index);
            for (let i = 0; i < amount; i++) {
                this.set(this.size - i - 1, null);
            }
            this.size -= amount;
        }
        else {
            this.move(0, amount, index);
            for (let i = 0; i < amount; i++) {
                this.set(i, null);
            }
            this.head += amount;
            this.size -= amount;
            if (this.head >= this.array.length) {
                this.head -= this.array.length;
            }
        }
    }
    getSize() {
        return this.size;
    }
}
exports.CircularArray = CircularArray;
//# sourceMappingURL=CircularArray.js.map