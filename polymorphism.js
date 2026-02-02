// Base class Shape
class Shape {
    calculateArea() {
        console.log("Area calculation not defined");
    }
}
// Child class Rectangle inherits from Shape
class Rectangle extends Shape {
    constructor(length, width) {
        super(); 
        this.length = length;
        this.width = width;
    }
    // Overriding the calculateArea() method
    calculateArea() {
        console.log("Rectangle Area:", this.length * this.width);
    }
}
// Child class Circle inherits from Shape
class Circle extends Shape {
    constructor(radius) {
        super(); // Call parent constructor
        this.radius = radius;
    }
    // Overriding the calculateArea() method
    calculateArea() {
        console.log("Circle Area:", 3.14 * this.radius * this.radius);
    }
}
// Using polymorphism: same method name, different behavior
let shapes = [
    new Rectangle(20, 15),
    new Circle(8)
];
// Loop through all shapes and call calculateArea()
// Each object executes its own overridden method
shapes.forEach(shape => shape.calculateArea());


/*
Explanation:

Polymorphism:
- "Polymorphism" means "many forms".
- Here, the same method name 'calculateArea' is used for different classes.
- When called on a Rectangle object, it calculates rectangle area.
- When called on a Circle object, it calculates circle area.
- This allows us to treat all shapes in a uniform way while preserving behavior specific to each class.

Method Overriding:
- Method overriding happens when a child class provides its own implementation 
  of a method that already exists in the parent class.
- Rectangle and Circle override the parent Shape's calculateArea() method.
- Calling calculateArea() on a child instance executes the child’s version, not the parent's.
*/
