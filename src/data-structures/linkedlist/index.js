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
    // return node;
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

  insertLast(data) {
    const last = this.getLast();
    const node = new Node(data, null);

    if (last) {
      last.next = node;
    } else {
      this.head = node;
    }
    return node;
  }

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

  //at
  // [1,2,3,4,5] index = 5 size = 5
  getAt(index) {
    let counter = 0;
    let node = this.head;

    while (node) {
      if (counter === index) return node;
      counter++;
      node = node.next;
    }
    return null;
  }

  removeAt(index) {
    if (!this.head) return;
    if (index === 0) {
      this.head = this.head.next;
      return;
    }

    const prev = this.getAt(index - 1);
    if (!prev || !prev.next) {
      return;
    }
    prev.next = prev.next.next;
  }

  // removeAt without using getAt
  // removeAt(index) {
  //   if (!this.head) return;
  //   if (index === 0) {
  //     this.head = this.head.next;
  //     return;
  //   }
  //   let counter = 0;
  //   let prev = this.head;
  //   let curr = this.head.next;

  //   while (curr) {
  //     counter++;
  //     if (counter === index) {
  //       prev.next = curr.next;
  //     }
  //     prev = curr;
  //     curr = curr.next;
  //   }
  // }

  insertAt(data, index) {
    if (!this.head) {
      let node = new Node(data);
      this.head = node;
      return;
    }

    if (index === 0) {
      this.head = new Node(data, this.head);
      return;
    }

    const prev = this.getAt(index - 1) || this.getLast();
    let node = new Node(data, prev.next);
    prev.next = node;
  }

  forEach(fn) {
    let node = this.head;
    let counter = 0;
    while (node) {
      fn(node, counter);
      node = node.next;
      counter++;
    }
  }

  *[Symbol.iterator]() {
    let node = this.head;
    while (node) {
      yield node;
      node = node.next;
    }
  }
}
module.exports = { Node, LinkedList };
