//Topic 1: Objects in JavaScript 
//Question No:1
//Create a simple object representing a Person 
let person = {
    name: "Aditi",
    age: 20,
    city: "Kathmandu",
    greet: function() {
        console.log("Hi, my name is " + this.name);
    }
};

//Question no:2
// Access using dot notation
console.log(person.name);
// Access using bracket notation
console.log(person["city"]);

//Question no:3
//// Update existing property
person.age = 22;
// Add new property dynamically
person.course = "Bsc.CSIT";
// Call method
person.greet();
console.log(person);

//Question no:4
//What an object is 
// An object is a collection of related data (properties) and functions (methods) that represent a single entity.
//Objects help organize information in a structured way.

// Why objects are useful in real-world applications:
// 1. They allow you to group related data together (like a person's info in this example).
// 2. Methods inside objects let you perform actions related to that data.
// 3. They make code organized, reusable, and easier to maintain.
// 4. Objects are widely used in applications like managing user accounts, products in an online store, or settings in an app.
