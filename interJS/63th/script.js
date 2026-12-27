// 63. Remove duplicate values from an array.
const duplicate = [1, 2, 4, 3, 2, 4, 1, 5];
const unique = [...new Set(duplicate)];

console.log(unique);
