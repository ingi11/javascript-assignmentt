// Practice 3 – Extract Property
// Task: Use map() to extract just the names into a new array.
// Expected output: ["Alice", "Bob", "Charlie"]

const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 20 }
];
const nameOnly = users.map(n => n.name);
console.log(nameOnly)

// Your code here