// 67. Create a Person class and extend it using a Student class. Use super().
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  display() {
    console.log(`Name: ${this.name}`);
    console.log(`Age: ${this.age}`);
  }
}

class Student extends Person {
  constructor(name, age, rollNo) {
    super(name, age);
    this.rollNo = rollNo;
  }

  display() {
    super.display();
    console.log(`Roll No: ${this.rollNo}`);
  }
}

const student1 = new Student("Dipak", 23, 101);
student1.display();