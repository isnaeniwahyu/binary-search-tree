import { prettyPrint } from "./prettyPrint.js";

class Node {
  constructor(data = []) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class Tree {    
    // constructor
    constructor() {
        this.root = null;
        this.array = [];
    }    

    // sorted array
    sortedArray(arr) {
      // remove duplicate and sorted the array
      return [...new Set(arr)].sort((a,b) => a - b);
            
    }
    
    // method build tree
    buildTree(arr, start = 0, end = arr.length - 1) {
      // call the sorted array
      this.array = this.sortedArray(arr);
      // edge cases
      if (start > end) return null;
    }
    
    buildTreeRecursive(arr){

    }
}

// ex: [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]