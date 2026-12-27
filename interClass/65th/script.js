// 65. Create an object with methods to calculate the area and perimeter of a rectangle.
const rectangle = {
  width: 10,
  height: 5,

  getArea() {
    return this.width * this.height;
  },

  getPerimeter() {
    return 2 * (this.width + this.height);
  }
};

console.log(rectangle.getArea());
console.log(rectangle.getPerimeter());
