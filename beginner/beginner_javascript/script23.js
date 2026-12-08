// reate an object representing a student with name, age, course and marks. Print all its properties.
let obj = {
    name: "John",
    age: 20,
    course: "Computer Science",
    marks: [80, 90, 75, 85]
};
for (let key in obj) {
    console.log(key + ": " + obj[key]);
}
// give the theory why you used the for in 
// The for...in loop is used to iterate over all enumerable properties of an object. In this case, it allows us to access each property (name, age, course, marks) of the student object and print its key-value pairs.