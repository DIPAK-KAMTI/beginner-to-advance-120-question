// Create an array of student objects and display their names.
let students = [
    { name: "John", age: 20, course: "Computer Science", marks: [80, 90, 75, 85] },
    { name: "Jane", age: 22, course: "Mathematics", marks: [85, 95, 80, 90] },
    { name: "Bob", age: 21, course: "Physics", marks: [75, 85, 80, 70] }
];
for (let i = 0; i < students.length; i++) {
    console.log(students[i].name);
}
// Dot notation key ke naam ko static rakhta hai; bracket notation key ko dynamically calculate kar sakta hai.