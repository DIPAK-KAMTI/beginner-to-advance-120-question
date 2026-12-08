//Use map() to create a new array containing the squares of [1, 2, 3, 4, 5].
let arr = [1, 2, 3, 4, 5];
console.log(arr);
let arr2 = arr.map((n) => n * n);
console.log(arr2);

// give all the inofrmation about the map function and how its return types work 
// The map() function creates a new array with the results of calling a function for every array element.
// The return type of the map() function is always an array.
// it can take three arguments: the current element, the index of the current element, and the array that map was called upon.