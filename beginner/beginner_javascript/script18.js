// Check whether a string is a palindrome.
// let str = "madam";
// let str2 = "";
// for(let char of str) {
//     str2 = str2 + char;
// }
// if (str == str2) {
//     console.log(str + " is a palindrome.");
// }

// Check whether a string is a palindrome.
// let str = "madam";
// let reversedStr = "";

// for (let i = str.length - 1; i >= 0; i--) {
//     reversedStr += str[i];
// }

// if (str === reversedStr) {
//     console.log(str + " is a palindrome.");
// } else {
//     console.log(str + " is not a palindrome.");
// }

// another method
let str = "madam";

let reversedStr = str.split("").reverse().join("");

if (str === reversedStr) {
    console.log(str + " is a palindrome.");
}