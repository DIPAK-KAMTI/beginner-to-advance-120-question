// Take a user's age and check whether they are eligible to vote.
let age = parseInt(prompt("Enter your age:"));
if (isNaN(age) || age < 0) {
    alert("Please enter a valid number for your age.");
} else if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}