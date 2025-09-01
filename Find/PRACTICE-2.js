// Practice 2 – Find a String
// Task: Find the first fruit that starts with the letter 'c'.
// Expected Output: cherry
// Hint: Use startsWith to find the fruit's name starting letter

const fruits = ['apple', 'banana', 'cherry', 'date'];

// Your code here
const result = fruits.find(fruit => fruit.startsWith('c'));


console.log(result)