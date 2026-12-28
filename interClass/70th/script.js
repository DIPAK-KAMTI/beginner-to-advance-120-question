// 70. Use the spread operator to merge two arrays and two objects.
const arr1 = [1, 2, 3];
const arr2 = [1, 2, 3, 4];

const obj1 = {
    std : "dipak"
}
const obj2 = {
    std : "dip"
}
const mergedArr = [...new Set([...arr1, ...arr2])];
console.log(mergedArr);
const mergedobj = [...new Set([...obj1, ...obj2])];
console.log(mergedobj);