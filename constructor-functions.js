//Constructor Functions 
//Question no:1
//Create a constructor function Car 
// Constructor function for creating Car objects
function Car(brand, model, year) {
    this.brand= brand;
    this.model= model;
    this.year= year;
    this.getDetails= function() { // Adding method to the object 
        console.log(
            this.brand+" " + this.model+"("+ this.year +")"
        );
    };
}

//Question no:2
//Create multiple instances of Car
let car1 = new Car("Ford", "Mustang", 2019);
let car2 = new Car("BMW", "X5", 2021);

//Question no:3
// Print details
car1.getDetails();
car2.getDetails();

//Question no:4
//What a constructor function is 
// A constructor function is a special type of function used to create multiple objects with the same structure (properties and methods) but different values. 
// Each object created with a constructor is called an instance.

//Why the new keyword is required
// 1. 'new' creates a new empty object automatically.
// 2. 'new' sets 'this' inside the constructor to refer to the new object.
// 3. 'new' automatically returns the new object from the constructor.
// Without 'new', the constructor would not create a proper object, and 'this' would point to the global object (or be undefined in strict mode).
