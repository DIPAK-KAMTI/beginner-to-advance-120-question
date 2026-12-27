// 61. Use forEach() to print all elements of an array. Explain why it doesn't return a new array.
// firstly the answer is the for each fucntion is only obey the condition for each iteration then inside we can do whatever we want tlike to print or to funciton call or anything

const number = [1, 2, 3, 4, 5, 56]
const printing = number.forEach(item => {
    console.log(item);
})
console.log(printing) // it will give undefined 