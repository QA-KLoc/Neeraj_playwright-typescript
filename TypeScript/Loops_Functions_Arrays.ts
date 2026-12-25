// Arrays - storing employee names
let employees: string[] = ["Rahul", "Neeraj", "Amit", "Priya", "Sneha"];

// Function to display all employees using a for loop
function displayEmployees() {
    console.log("Employee List:");

    for (let i = 0; i < employees.length; i++) {
        console.log(employees[i]);
    }
}

// Function to search for an employee
function searchEmployee(name: string) {
    let found = false;

    for (let employee of employees) {
        if (employee.toLowerCase() === name.toLowerCase()) {
            found = true;
            break;
        }
    }

    if (found) {
        console.log(name + " is present in the employee list");
    } else {
        console.log(name + " is not present in the employee list");
    }
}

// Function to add a new employee
function addEmployee(name: string) {
    employees.push(name);
    console.log(name + " has been added successfully");
}

// Function to count total employees
function countEmployees() {
    console.log("Total employees: " + employees.length);
}

// Calling functions
displayEmployees();

console.log("----------------");

searchEmployee("Neeraj");
searchEmployee("Karan");

console.log("----------------");

addEmployee("Karan");

console.log("----------------");

displayEmployees();
countEmployees();