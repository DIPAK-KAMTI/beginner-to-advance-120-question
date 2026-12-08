let num = 231;
let result = 0;
while(num!=0) {
    let digit = num % 10;
    result = (result*10) + digit;
    num = Math.floor(num/10);
}
console.log("Original number:", 231);
console.log("Reversed number:", result);