// Take two numbers and perform addition, subtraction, multiplication, division and modulus.
// how tot get input from user 
let num1 = parseFloat(prompt("Enter first number:"));
let num2 = parseFloat(prompt("Enter second number:"));
let sum = num1 + num2;
let sub = num1 - num2;
let mul = num1 * num2;
let div;
let mod;


console.log("your sum is: " + sum);
console.log("your subtraction is: " + sub);
console.log("your multiplication is: " + mul);
if (num2 !== 0) {
    div = num1 / num2;
    mod = num1 % num2;
    console.log("your division is: " + div);
    console.log("your modulus is: " + mod);
} else {
    console.log("Zero se division ya modulus nahi ho sakta");
}
