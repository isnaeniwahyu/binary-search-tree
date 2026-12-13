import { prettyPrint } from "./prettyPrint.js";
import Queue from "./queue.js";

class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

export default class Tree {  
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
    
    // method build tree recursively
    buildTreeRecursive(arr, start = 0, end = arr.length - 1) {         
      // base case
      if (start > end) return null;

      let mid = Math.floor((start + end) / 2);
      let root = new Node(arr[mid]);

      root.left = this.buildTreeRecursive(arr, start, mid - 1);
      root.right = this.buildTreeRecursive(arr, mid + 1, end);

      return root;
    }
    
    // return the recursive bst
    buildTree(arr){
      let newArr = this.sortedArray(arr);
      this.root = this.buildTreeRecursive(newArr, 0, newArr.length -1);

      return this.root;
    }

    // Breadth-first Traversal
    // level order
    levelOrderForEach(callback) {
      if (typeof callback !== "function") {
        throw new Error("Need a callback fn");
      }

      // if not null
      const queue = new Queue();

      // base case
      if (this.root === null) return;

      queue.enqueue(this.root);      
      while(!queue.isEmpty()) {
        // take first node from front
        const current = queue.dequeue();
        
        // callback on node's value
        callback(current.data);        
        
        if(current.left) queue.enqueue(current.left);
        if(current.right) queue.enqueue(current.right);
      }      
    }

    // depth-first traversal
    // inOrder
    inOrderForEach(callback, node = this.root) {
      // guard case for callbacks function
      if (typeof callback !== "function"){
        throw new Error("Need a callback fn");
      }

      // <left> <root> <right>
      // base case
      if (node === null) return;
      
      this.inOrderForEach(callback, node.left);
      callback(node.data);
      this.inOrderForEach(callback, node.right);
    }

    // inOrderTraversal
    inOrder(node = this.root, arr = []) {      
      // base case
      if (node  === null) return arr;

      // <left> <root> <right>
      this.inOrder(node.left, arr);
      arr.push(node.data);
      this.inOrder(node.right, arr)

      return arr;
    }

    // preOrder for each
    preOrderForEach(callback, node = this.root) {
      // guard case for callbacks function
      if (typeof callback !== "function") {
        throw new Error ("Need a callback fn");
      }
      
      // <root> <left> <right>    
      // basecase
      if (node === null) return;
      // print current node.data
      callback(node.data);

      // go left first and then right subtree
      this.preOrderForEach(callback, node.left);
      this.preOrderForEach(callback, node.right);
    }

    // postOrder
    postOrderForEach(callback, node = this.root) {
      // guardcase for callbacks function
      if (typeof callback !== "function") {
        throw new Error ("Need a callback fn");
      }

      // <left> <right> <root>
      // base case
      if (node === null) return;
      this.postOrderForEach(callback, node.left);
      this.postOrderForEach(callback, node.right);
      callback(node.data);
    }

    // helper function    
    // includes method
    includes(value) {
      // looping through array and checks the value
      // base case 
      let node = this.root      
      
      while(node) {
        // base case
        if(node.data === value) return true;
        
        // check if the data bigger than the value
        if(node.data > value) {
          node = node.left;
        } else {
          node = node.right;
        }
      }
      // if none match
      return false;
    }
    
    // to return and find the value 
    findNode(value) {
      // base case
      let node = this.root;      
      
      while(node) {
        // check if its same
        if (node.data === value) return node;

        // chek if value is bigger than current node
        if(value > node.data) {
          node = node.right;
        } else {
          node = node.left
        }
      }
      // return undefined if no value in node
      return undefined;
    }

    // inserting a new val
    insert(val) {
      console.log(`Inserting a new value..${val}`);
      let currentRoot = this.root;

      // if it's empty bst
      if(!currentRoot) {
        return this.root = new Node(val);        
      }

      // looping through bst
      while (true) {
        // base case if it same value
        if (currentRoot.data === val) return;

        // check left & right
        if (currentRoot.data > val) {
          if (currentRoot.left) {
           currentRoot = currentRoot.left;
          } else {
            return currentRoot.left = new Node (val);
          }
        } else if (currentRoot.data < val) {
            if (currentRoot.right) {
              currentRoot = currentRoot.right;
            } else {
              return currentRoot.right = new Node (val);
            }           
        }
      } 
    }  

    // return minimum value of left subtree
    min(root) {      
      // guard
      if(!root) return null;
      // base case 1: if no left subtree
      if(!root.left) {
        return root.data;
      } else {
        // case 2 : if there's a left subtree
        return this.min(root.left);
      }     
    }

    // return maximum value of right subtree
    max(root) {
      // guard
      if(!root) return null;
      // base case 1: if there's no right subtree
      if(!root.right) {
        return root.data;
      } else {
        return this.max(root.right);
      }
    }

    // delete node recursion
    deleteNode(root, val) {
      // empty case
      if (!root) return null;
      
      if(val > root.data) {
        root.right = this.deleteNode(root.right, val);
      } else if (val < root.data) {
        root.left = this.deleteNode(root.left, val);
      } else {
        // case if same root.data and val
        // case 1: if only no child 
        if(!root.left && !root.right) {
          return null;
        }

        // case 2: if only 1 child
        if(!root.left) {
          return root.right;
        } else if (!root.right) {
          return root.left;
        }
        

        // case 3: if got both child
        root.data =  this.min(root.right);
        root.right = this.deleteNode(root.right, root.data);
      }
      return root;
    }

    // delete item
    deleteItem(val) {    
      // logs 
      console.log(`Removing a value of ${val}...`);      
      // recursion or retrieve from other method
      this.root = this.deleteNode(this.root, val);
    }    

    // height
    height(value) {
      let node = this.findNode(value);

      if (node) {
        return this.findHeight(node)
      }
      return undefined;
    }

    findHeight(node = this.root) {
      if (node === null) return -1;

      // recursively call into left subtree and right subtree
      let heightOfLeft = this.findHeight(node.left)
      let heightOfRight = this.findHeight(node.right);
      
      return Math.max(heightOfLeft, heightOfRight) + 1;
    }

    // check how depth the given value in the node
    depth(value) {
      // case value must a number
      if(typeof value != "number") throw new Error('Parameter must a number / int');
      return this.findDepth(value);
    }

    // travel and give back depth value of given parameter
    findDepth(value, node = this.root, distance = 0) {
                  
      // If no value in tree
      if (node === null) return undefined;

      // base case
      if (value === node.data) return distance;

      // recursively check if value bigger, go right if smaller, go left.
      if (value > node.data) {
        return this.findDepth(value, node.right, distance + 1);
      } else if (value < node.data) {
        return this.findDepth(value, node.left, distance + 1);
      }
    }

    // check if binary tree is balanced
    isBalanced(node = this.root) {
      // base case
      if (node === null) return true;

      let leftHeight = this.findHeight(node.left);
      let rightHeight = this.findHeight(node.right);
      
      let heightDifference = leftHeight - rightHeight;
      
      if (Math.abs(heightDifference) > 1)  {
        return false;
      } else {
        return (
          this.isBalanced(node.left) &&
          this.isBalanced(node.right)
        );                  
      }
    }

    // rebalance() tree
    rebalance() {
      // old roots
      let newBalanceTree = this.inOrder();            
      
      return this.root = this.buildTree(newBalanceTree);      
    };
}