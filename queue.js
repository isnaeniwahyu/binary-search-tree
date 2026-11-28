export default class Queue {
  constructor() {
    this.items = [];
  }

  // general function
  enqueue(element) {
    return this.items.push(element);
  }

  dequeue() {
    // if it's empty return null, if not remove first element.
    return this.isEmpty() ? null : this.items.shift();
  }


  // helper function
  // isEmpty()
  isEmpty() {
    return this.items.length === 0;
  }

  // logs
  getSize() {
    return this.items.length;
  }

  print() {
    console.log(this.items.join(" -> "));
  }
}

const queue = new Queue();

queue.enqueue(1)
queue.enqueue(2)
queue.enqueue(3)
queue.print();
queue.dequeue();
queue.print();