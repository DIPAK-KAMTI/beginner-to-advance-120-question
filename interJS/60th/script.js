// 60. Use reduce() to calculate the sum of all array elements.
const numbers = [1, 2, 3, 4, 5, 6, 6, 67];
const sum = numbers.reduce((previous, current) => {
    return previous + current
}, 0);

console.log(sum);