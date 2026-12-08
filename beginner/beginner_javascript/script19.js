// create an array of five numbers and print each element using a loop.
let numbers = [10, 20, 30, 40, 50];
// numbers.forEach((num) => console.log(num));
// forEach() runs a callback function once for every array element:
// forEach() does not execute callbacks truly simultaneously or for all elements in one operation. It runs the callback synchronously.

for(let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}