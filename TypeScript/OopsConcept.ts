// 1. Encapsulation
// 2. Inheritance
// 3. Polymorphism
// 4. Abstraction


// Class and Object

class Employee {

    name: string;
    department: string;
    salary: number;

    constructor(name: string, department: string, salary: number) {
        this.name = name;
        this.department = department;
        this.salary = salary;
    }

    displayDetails() {
        console.log("Employee Name:", this.name);
        console.log("Department:", this.department);
        console.log("Salary:", this.salary);
    }
}

let employee1 = new Employee("Neeraj", "QA Testing", 25000);


// Encapsulation

class BankAccount {

    private balance: number = 10000;

    public deposit(amount: number) {

        if (amount > 0) {
            this.balance += amount;
            console.log("Amount deposited successfully");
        }
    }

    public checkBalance() {
        console.log("Current Balance:", this.balance);
    }
}

let account = new BankAccount();

account.deposit(5000);
account.checkBalance();


// Inheritance

class Vehicle {

    startEngine() {
        console.log("Vehicle engine started");
    }
}

class Car extends Vehicle {

    drive() {
        console.log("Car is moving");
    }
}

let myCar = new Car();

myCar.startEngine();
myCar.drive();

// Polymorphism

class Browser {

    launch() {
        console.log("Launching browser");
    }
}

class Chrome extends Browser {

    launch() {
        console.log("Launching Chrome browser");
    }
}

class Firefox extends Browser {

    launch() {
        console.log("Launching Firefox browser");
    }
}

let browser1: Browser = new Chrome();
let browser2: Browser = new Firefox();

browser1.launch();
browser2.launch();


// Abstraction


abstract class Payment {

    abstract makePayment(amount: number): void;

    paymentStatus() {
        console.log("Payment process completed");
    }
}

class UpiPayment extends Payment {

    makePayment(amount: number) {
        console.log("Paid using UPI:", amount);
    }
}

class CardPayment extends Payment {

    makePayment(amount: number) {
        console.log("Paid using Card:", amount);
    }
}

let upi = new UpiPayment();
upi.makePayment(2000);
upi.paymentStatus();

let card = new CardPayment();
card.makePayment(5000);