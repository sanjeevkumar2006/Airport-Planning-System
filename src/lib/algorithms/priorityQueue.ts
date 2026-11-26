// ============================================================
// Min-Priority Queue (Binary Heap)
// ============================================================
// A proper min-heap implementation for Uniform Cost Search.
// Items are dequeued in ascending priority order.

interface HeapEntry<T> {
  item: T;
  priority: number;
}

export class MinPriorityQueue<T> {
  private heap: HeapEntry<T>[] = [];

  /** Number of items in the queue. */
  size(): number {
    return this.heap.length;
  }

  isEmpty(): boolean {
    return this.heap.length === 0;
  }

  /** Insert an item with the given priority. */
  enqueue(item: T, priority: number): void {
    this.heap.push({ item, priority });
    this._bubbleUp(this.heap.length - 1);
  }

  /** Remove and return the item with the lowest priority. */
  dequeue(): T | undefined {
    if (this.heap.length === 0) return undefined;
    const top = this.heap[0];
    const last = this.heap.pop()!;
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this._sinkDown(0);
    }
    return top.item;
  }

  /** Peek at the lowest-priority item without removing it. */
  peek(): T | undefined {
    return this.heap.length > 0 ? this.heap[0].item : undefined;
  }

  /** Return all items in the queue (not necessarily in order). */
  toArray(): T[] {
    return this.heap.map((e) => e.item);
  }

  /** Clear the queue. */
  clear(): void {
    this.heap = [];
  }

  // ---- Heap internals ----

  private _bubbleUp(i: number): void {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (this.heap[parent].priority <= this.heap[i].priority) break;
      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
      i = parent;
    }
  }

  private _sinkDown(i: number): void {
    const n = this.heap.length;
    while (true) {
      let smallest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      if (left < n && this.heap[left].priority < this.heap[smallest].priority) {
        smallest = left;
      }
      if (right < n && this.heap[right].priority < this.heap[smallest].priority) {
        smallest = right;
      }
      if (smallest === i) break;
      [this.heap[smallest], this.heap[i]] = [this.heap[i], this.heap[smallest]];
      i = smallest;
    }
  }
}
