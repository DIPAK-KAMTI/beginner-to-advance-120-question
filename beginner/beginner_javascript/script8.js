// Print the multiplication table of any given number.
let num = parseFloat(prompt("Enter a number:"));
if (isNaN(num)) {
    alert("Please enter a valid number.");
} else {
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${num * i}`);
    }
}