import Tree from "./app.js";
import {prettyPrint}  from "./prettyPrint.js";

const tree = new Tree();

tree.buildTree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
// tree.buildTree([10]);

// inserting & deleting
// prettyPrint(tree.root);
// tree.insert(2);
// prettyPrint(tree.root);
// tree.insert(5);
// tree.insert(3);
tree.insert(7000);
tree.insert(6500);
// tree.insert(7500);
// prettyPrint(tree.root);

// tree.deleteItem(4);
prettyPrint(tree.root);

// height testing
// console.log(tree.height(5));

// // order travel
// tree.levelOrderForEach((value) => console.log(value));
// console.log('PreOrder');
// tree.preOrderForEach((value) => console.log(value));
// console.log('inOrder');
// tree.inOrderForEach((value) => console.log(value));
// console.log('postOrder');
// tree.postOrderForEach((value) => console.log(value));

// depth testing
// console.log(tree.depth(8));
// console.log(tree.depth(4));
// console.log(tree.depth(67));
// console.log(tree.depth(1));
// console.log(tree.depth(5));
// console.log(tree.depth(9));
// console.log(tree.depth(324));
// console.log(tree.depth(3));
// console.log(tree.depth(7));
// console.log(tree.depth(23));
// console.log(tree.depth(6345));
// console.log(tree.depth(0));
// console.log(tree.depth(2));
// console.log(tree.depth(6));
// console.log(tree.depth(10000));
// console.log(tree.depth("8"));

console.log(tree.isBalanced());
tree.rebalance();
prettyPrint(tree.root);