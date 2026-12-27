// 64. Find the second-largest number in an array.
const arr = [2, 45, 2, 56, 1, 5];

const secondLargest = [...new Set(arr)]
    .sort((a, b) => b - a)[1];

console.log(secondLargest);