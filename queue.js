export default class Queue {
  constructor() {
    this.items = [];
    this.head = 0;
  }

  // general function
  enqueue(element) {
    return this.items.push(element);
  }

  dequeue() {
    // if it's empty return null, if not remove first element.
    if(this.isEmpty()) return null;

    this.item = this.items[this.head];
    this.items[this.head] = undefined; // delete or remove first Q
    this.head++;
    return this.item;    
  }


  // helper function
  // isEmpty()
  isEmpty() {
    return this.head >= this.items.length;
  }

  // logs
  getSize() {
    return this.items.length - this.head;
  }

  print() {
    console.log(this.items.join(" -> "));
  }
}