// 62. Sort an array of numbers in ascending and descending order.
const numbers = [12, 2, 13, 4, 15, 6];

const ascending = [...numbers].sort((a, b) => a - b);
const descending = [...numbers].sort((a, b) => b - a);

console.log("Ascending:", ascending);
console.log("Descending:", descending);
console.log([...numbers])