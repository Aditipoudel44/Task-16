class BankAccount {
    #balance; // Private property, cannot be accessed outside the class
    constructor(balance) {
        this.#balance = balance; // Initialize the balance
    }
    // Public method to deposit money
    deposit(amount) {
        this.#balance += amount;
    }
    // Public method to withdraw money
    withdraw(amount) {
        if (amount <= this.#balance) {
            this.#balance -= amount;
        } else {
            console.log("Insufficient balance");
        }
    }
    // Public method to check balance
    getBalance() {
        console.log("Balance:", this.#balance);
    }
}
// Create a BankAccount instance
let account = new BankAccount(5000);
account.deposit(1000); 
account.withdraw(700);
// Get balance using method
account.getBalance(); 
// Trying to access private property directly 
//console.log(account.#balance); // SyntaxError: Private field '#balance' must be declared in an enclosing class

/*
Encapsulation:
- Encapsulation is the concept of bundling data (properties) and methods that operate on that data 
  into a single unit (class).
- It restricts direct access to some of the object's components, exposing only controlled ways
  to interact with them.
- In this example, the balance is encapsulated inside the BankAccount class, 
  and we interact with it only through deposit(), withdraw(), and getBalance() methods.

Data Hiding:
- Data hiding is the practice of keeping certain properties or information private,
  so they cannot be accessed or modified directly from outside the class.
- Using the private field #balance ensures no external code can change it accidentally or maliciously.
- This protects the integrity of the data and ensures controlled, predictable operations.
- Example: 'account.#balance' is not accessible, preventing direct tampering.
*/
