// Practice 6 – Convert Objects
// Task: Use map() to create a new array of strings like "Laptop: $1000".
// Expected output: ["Laptop: $1000", "Phone: $500", "Tablet: $750"]

const products = [
  { name: "Laptop", price: 1000 },
  { name: "Phone", price: 500 },
  { name: "Tablet", price: 750 }
];

// Your code here

const newArr = products.map((product )=> {
  return `${product.name} : $ ${product.price}`
}
);
console.log(newArr);
