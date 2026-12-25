// Creating an employee object
let employee = {
    employeeId: 101,
    name: "Neeraj",
    department: "QA Testing",
    salary: 25000,
    isActive: true
};

// Display employee details
console.log("Employee Details:");
console.log("ID:", employee.employeeId);
console.log("Name:", employee.name);
console.log("Department:", employee.department);
console.log("Salary:", employee.salary);
console.log("Active Employee:", employee.isActive);

// Updating employee details
employee.salary = 30000;
employee.department = "Automation Testing";

console.log("----------------");

// Display updated details
console.log("Updated Employee Details:");
console.log(employee);

// Adding a new property
// employee.location = "Bengaluru";

// console.log("Employee Location:", employee.location);