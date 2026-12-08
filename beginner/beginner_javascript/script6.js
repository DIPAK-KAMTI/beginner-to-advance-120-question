// Write a program to find the greatest among three numbers.
let num1 = parseFloat(prompt("Enter the first number:"));
let num2 = parseFloat(prompt("Enter the second number:"));
let num3 = parseFloat(prompt("Enter the third number:"));

if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
    alert("Please enter valid numbers.");
} else {
    let greatest = Math.max(num1, num2, num3);
    console.log("The greatest number is:", greatest);
}