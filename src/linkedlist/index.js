// --- Directions
// Implement classes Node and Linked Lists
// See 'directions' document

class Node {
  constructor(data, next = null) {
    this.data = data;
    this.next = next;
  }
}

class LinkedList {
  constructor(data, next) {
    this.head = null;
  }

  getFirst() {
    return this.head;
  }

  insertFirst(data) {
    const node = new Node(data, this.head);
    this.head = node;
    return node;
  }

  removeFirst() {
    if (!this.head) return;
    this.head = this.head.next;
  }

  //last

  getLast() {
    if (!this.head) return null;

    let node = this.head;
    while (node) {
      if (node.next === null) return node;
      node = node.next;
    }
    return node;
  }

  insertLast(data) {}

  removeLast() {
    if (!this.head) return;
    if (this.head.next === null) {
      this.head = null;
      return;
    }

    let prev = this.head;
    let node = this.head.next;

    while (node.next) {
      prev = node;
      node = node.next;
    }
    prev.next = null;
  }

  clear() {
    this.head = null;
    return this.size();
  }

  size() {
    let counter = 0;
    let node = this.head;
    while (node) {
      counter++;
      node = node.next;
    }
    return counter;
  }
}

module.exports = { Node, LinkedList };
