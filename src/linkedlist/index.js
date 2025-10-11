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
    this.data = data;
    this.next = next;
  }
}

const linkedList = new LinkedList();
linkedList.insertFirst();

module.exports = { Node, LinkedList };
