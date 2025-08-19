class Node {
    constructor(value, left = null, right = null) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}

class Tree {
    constructor(root) {
        this.root = root;
    }

    buildTree(arr) {
        if (!arr.length) return null;
        let array = [...new Set(this.mergeSort(arr))];
        let middle = (Math.floor(array.length / 2));
        const root = new Node(array[middle], this.buildTree(array.slice(0, middle)), this.buildTree(array.slice(middle + 1)));
        return root;
    }

 mergeSort(arr) {
    if (arr.length <= 1) {
        return arr;
    } 
    const middle = Math.floor(arr.length/2);
    const left = arr.slice(0, middle);
    const right = arr.slice(middle);

    return this.mergeAndSort(this.mergeSort(left), this.mergeSort(right));
}

 mergeAndSort(left, right) {
    let arr = [];
    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            arr.push(left[i])
            i++;
        } else {
            arr.push(right[j]);
            j++;
        }
    }
    return arr.concat(left.slice(i)).concat(right.slice(j));
}
   insert(value, node = this.root) {
    if (node === null) {
        const newNode = new Node(value);
        if (this.root === null) this.root = newNode;
        return newNode;
    }
    if (value < node.value) {
        node.left = this.insert(value, node.left);
     } else if (value > node.value) {
            node.right = this.insert(value, node.right);
    }
    return node;
   }

   delete(value, node = this.root) {
    if (node === null) return null;
    if (value < node.value) {
        node.left = this.delete(value, node.left);
    } else if (value > node.value) {
        node.right = this.delete(value, node.right);
    } else {
        if (node.left === null && node.right === null) {
            return null;
        } else if (node.left === null) {
            return node.right;
        } else if (node.right === null) {
            return node.left;
        } 
        else {
            let successor = this.findMin(node.right);
            node.value = successor.value;
            node.right = this.delete(successor.value, node.right);
        }
    }
    return node;
   }

   findMin(node) {
    while (node.left !== null) {
        node = node.left;
    }
    return node;
   }

   find(value, node = this.root) {
    if (node === null) return null;
    if (value === node.value) return node;

    if (value < node.value) {
        return this.find(value, node.left);
    } else {
        return this.find(value, node.right);
    }
   }

   levelOrderForEach(callback) {
    if (typeof callback !== "function") {
        throw new Error("require callback function");
    }
    if (this.root === null) return;
    
    const queue = [this.root];
    while (queue.length > 0) {
        const current = queue.shift();
        callback(current);
        if (current.left !== null) queue.push(current.left);
        if(current.right !== null) queue.push(current.right);
    }
   }
   inOrderForEach(callback, node = this.root) {
    if (typeof callback !== "function") {
        throw new Error("require callback function");
    }
    if (node === null) return;
    this.inOrderForEach(callback, node.left);
    callback(node);
    this.inOrderForEach(callback, node.right);
   }
   preOrderForEach(callback, node = this.root) {
    if (typeof callback !== "function") {
        throw new Error("require callback function");
    }
    if (node === null) return;
    callback(node);
    this.preOrderForEach(callback, node.left);
    this.preOrderForEach(callback, node.right);
   }
   postOrderForEach(callback, node = this.root) {
    if (typeof callback !== "function") {
        throw new Error("require callback function");
    }
    if (node === null) return;
    this.postOrderForEach(callback, node.left);
    this.postOrderForEach(callback, node.right);
    callback(node);
   }

   height(value, node = this.root) {
    if (node === null) return null;
    const targetNode = this.find(value, node);
    if (targetNode === null) return null;
    const getHeight = (n) => {
        if (n === null) return -1;
        return 1 + Math.max(getHeight(n.left), getHeight(n.right));
    };
    return getHeight(targetNode);
   }
   depth(value, node = this.root, currDepth = 0) {
    if (node === null) return null;
    if (value === node.value) {
        return currDepth;
    } else if (value < node.value) {
        return this.depth(value, node.left, currDepth + 1);
    } else if (value > node.value) {
        return this.depth(value, node.right, currDepth + 1);
    }
   }

   isBalanced(node = this.root) {
    const check = (n) => {
        if (n === null) return 0;
        const left = check(n.left);
        if (left === -1) return -1;
        const right = check(n.right);
        if (right === -1) return -1;
        if (Math.abs(left - right) > 1) return -1;
        return 1 + Math.max(left, right);
    };
    return check(node) !== -1;
   }

   rebalance() {
    const values = [];
    this.inOrderForEach(node => values.push(node.value));
    this.root = this.buildTree(values);
   }
}

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};

const tree = new Tree();
tree.root = tree.buildTree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 27, 55]);
prettyPrint(tree.root);
tree.insert(100);
prettyPrint(tree.root);
tree.delete(100);
prettyPrint(tree.root);
console.log(tree.find(55));
if (tree.isBalanced()) console.log("is balanced");
tree.postOrderForEach(node => console.log(node.value));
console.log("")
tree.inOrderForEach(node => console.log(node.value));
console.log("")
tree.preOrderForEach(node => console.log(node.value));
console.log("")
tree.insert(38293922);
tree.insert(82933);
tree.insert(2773);
tree.insert(829329399233);
tree.insert(8293929293);
tree.insert(29992982933);
tree.insert(12893);
if (!tree.isBalanced()) console.log("not balanced");
prettyPrint(tree.root);
tree.rebalance();
prettyPrint(tree.root);
if (tree.isBalanced()) console.log("is balanced");
console.log("")
tree.postOrderForEach(node => console.log(node.value));
console.log("")
tree.inOrderForEach(node => console.log(node.value));
console.log("")
tree.preOrderForEach(node => console.log(node.value));
console.log("")