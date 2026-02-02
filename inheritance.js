// 1. Base class Animal
class Animal {
    // Constructor to initialize properties
    constructor(name) {
        this.name = name; 
    }
    // Method to make a generic sound
    makeSound() {
        console.log(this.name +  " makes a sound.");
    }
}

// 2. Child class Dog that inherits from Animal
class Cat extends Animal {
    // Constructor for Dog
    constructor(name) {
        // Call the constructor of the parent class (Animal)
        super(name); // 'super' is used to access parent class constructor
    }
    // Override the makeSound() method
    makeSound() {
        console.log(this.name + " sounds: Meow! ");
    }
}
// 3. Create instances and call methods
// Instance of Animal
let animal1 = new Animal("Animal");
animal1.makeSound(); 

// Instance of Dog
let cat1 = new Cat("Oreo");
cat1.makeSound(); 


/*
Inheritance:
- Inheritance allows one class (child) to acquire properties and methods of another class (parent).
- It helps in code reuse and creating hierarchical relationships.

extends:
- The 'extends' keyword is used to create a child class that inherits from a parent class.
- Example: 'class Dog extends Animal' means Dog inherits from Animal.

super:
- The 'super' keyword is used inside the child class constructor to call the parent class constructor.
- It ensures the parent class is properly initialized.
- 'super' can also be used to call parent methods inside overridden methods.

Method Overriding:
- Child classes can define methods with the same name as parent methods.
- This replaces the parent method for that child class instance.
- Example: Dog overrides makeSound() to bark instead of generic sound.
*/
