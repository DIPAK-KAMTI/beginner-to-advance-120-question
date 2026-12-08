// Write a program to check whether a number is even or odd.
let num1 = parseFloat(prompt("Enter a number:"));
if (isNaN(num1) || num1 < 0) {
    alert("Please enter a valid number.");
} else if (num1 % 2 === 0) {
    console.log("The number is even.");
} else {
    console.log("The number is odd.");
}