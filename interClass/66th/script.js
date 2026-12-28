// 66. Create a class named Student with a constructor and a method to display student details.
class Student {
  constructor(name, age, rollNo) {
    this.name = name;
    this.age = age;
    this.rollNo = rollNo;
  }

  displayDetails() {
    console.log(`Name: ${this.name}`);
    console.log(`Age: ${this.age}`);
    console.log(`Roll No: ${this.rollNo}`);
  }
}

// Creating an instance of the Student class
const student1 = new Student("Dipak", 23, 101);

// Calling the method to display details
student1.displayDetails();