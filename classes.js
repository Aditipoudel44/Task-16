//ES6 Classes
// 1. Create a class Student
class Student {
    // Constructor to initialize properties
    constructor(name, rollNumber, grade) {
        this.name = name;            
        this.rollNumber = rollNumber; 
        this.grade = grade;         
    }
    // Method to display student info
    getStudentInfo() {
        console.log("Name: " + this.name);
        console.log("Roll Number: " + this.rollNumber);
        console.log("Grade: " + this.grade);
    }
    // 4. Static method
    static clgName() {
        // Static methods belong to the class itself, not to instances
        console.log("College: Xavier Academy");
    }
}

// 2. Create multiple student objects using the class
let student1 = new Student("Aditi", 101, "A");
let student2 = new Student("Srijita", 102, "B+");
let student3 = new Student("Prachi", 103, "A+");

// Call the method to print details of each student
student1.getStudentInfo();
student2.getStudentInfo();
student3.getStudentInfo();
// 4. Call the static method (note: cannot be called on instances)
Student.clgName(); 

/* 3. Comparison: Classes vs Constructor Functions
1. Syntax:
   - Classes provide a cleaner, more modern syntax (ES6+) for creating objects.
   - Constructor functions are older syntax using 'function' and 'this'.

2. Inheritance:
   - Classes use 'extends' and 'super' keywords for inheritance.
   - Constructor functions require setting up prototype manually.

3. Methods:
   - Methods defined inside classes are automatically added to the prototype.
   - In constructor functions, methods defined inside the function are recreated for each instance (less memory-efficient).

4. Static Methods:
   - Classes allow static methods that belong to the class itself, not instances.
   - Constructor functions do not have a straightforward syntax for static methods.

5. Usage:
   - Classes are preferred in modern JS for readability and maintainability.
   - Constructor functions are still valid, mostly in older codebases.
*/
