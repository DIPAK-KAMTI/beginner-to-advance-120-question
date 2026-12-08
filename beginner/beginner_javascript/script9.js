//  Calculate the sum of numbers from 1 to N.
let num = parseFloat(prompt("Enter a number:"));
let sum = 0;

if (isNaN(num)) {
    alert("Please enter a valid number.");
} else {
    for (let i = 1; i <= num; i++) {
        sum += i;
    }
    console.log("The sum of numbers from 1 to", num, "is:", sum);
}