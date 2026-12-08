// Write a program to print numbers from 1 to 100 using a for loop.
// for (let i = 1; i <= 100; i++) {
//     console.log(i);
// }
// let numbers = "";

// for (let i = 1; i <= 100; i++) {
//     numbers += i + ", ";
// }

// console.log(numbers);
let numbers = [];

for (let i = 1; i <= 100; i++) {
    numbers.push(i);
}

document.body.innerHTML = numbers.join(", ");