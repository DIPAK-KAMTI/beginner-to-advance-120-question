// 68. Demonstrate the use of static methods and static properties in a class.
class Student {
  // Static property (belongs to the class, not individual objects)
    static schoolName = "Brainware University";
    static  totalStudents = 0;

    constructor(name, rollNo){
        this.name = name;
        this.rollNo = rollNo;

        Student.totalStudents++;
    }

  // Regular method (called on objects)
  displayDetails() {
    console.log(`Name: ${this.name}, Roll No: ${this.rollNo}, School: ${Student.schoolName}`);
  }

  // Static method (called directly on the class)
  static getTotalStudents() {
    console.log(`Total students enrolled: ${Student.totalStudents}`);
  }
}

const student1 = new Student("Dipak", 101);
const student2 = new Student("Vishal", 102);

// Calling regular method on objects
student1.displayDetails();
student2.displayDetails();

// Accessing static property & method DIRECTLY on the class
console.log(Student.schoolName);
Student.getTotalStudents();