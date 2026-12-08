// factorial
function fact(num) {
    let factorial = 1;
    for (let i = 1; i <= num; i++) {
        factorial *= i;
    }
    return factorial
}

let num = parseFloat(prompt("Enter a number:"));
if(isNaN(num) || num <= 0) {
    alert("Please enter a valid positive number.");
} else {
    console.log("The factorial of", num, "is:", fact(num));
}
