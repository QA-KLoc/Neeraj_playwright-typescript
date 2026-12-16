// 1. ARITHMETIC OPERATORS

let a: number = 20;
let b: number = 10;

console.log("----- ARITHMETIC OPERATORS -----");

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % 3);
console.log("Exponentiation:", 2 ** 3);


// 2. ASSIGNMENT OPERATORS

console.log("----- ASSIGNMENT OPERATORS -----");

let num: number = 10;

num += 5;
console.log("Addition Assignment:", num);

num -= 3;
console.log("Subtraction Assignment:", num);

num *= 2;
console.log("Multiplication Assignment:", num);

num /= 4;
console.log("Division Assignment:", num);

num %= 3;
console.log("Modulus Assignment:", num);


// 3. COMPARISON OPERATORS

console.log("----- COMPARISON OPERATORS -----");

let x: number = 10;
let y: number = 20;

console.log("Equal:", x == y);
console.log("Strict Equal:", x === y);
console.log("Not Equal:", x != y);
console.log("Strict Not Equal:", x !== y);
console.log("Greater Than:", x > y);
console.log("Less Than:", x < y);
console.log("Greater Than or Equal:", x >= y);
console.log("Less Than or Equal:", x <= y);


// 4. LOGICAL OPERATORS

console.log("----- LOGICAL OPERATORS -----");

let age: number = 24;
let hasID: boolean = true;

console.log("AND:", age >= 18 && hasID);
console.log("OR:", age >= 18 || hasID);
console.log("NOT:", !hasID);


// 5. INCREMENT AND DECREMENT OPERATORS

console.log("----- INCREMENT / DECREMENT -----");

let count: number = 5;

console.log("Original:", count);

count++;
console.log("Post Increment:", count);

count--;
console.log("Post Decrement:", count);

let first: number = 10;
console.log("Postfix:", first++);
console.log("After Postfix:", first);

let second: number = 10;
console.log("Prefix:", ++second);
console.log("After Prefix:", second);


// 6. TERNARY OPERATOR

console.log("----- TERNARY OPERATOR -----");

let studentAge: number = 20;

let eligibility: string =
    studentAge >= 18 ? "Eligible" : "Not Eligible";

console.log("Eligibility:", eligibility);


// 7. STRING OPERATORS

console.log("----- STRING OPERATORS -----");

let firstName: string = "Neeraj";
let lastName: string = "Kumar";

let fullName: string = firstName + " " + lastName;

console.log("Full Name:", fullName);


// 8. TYPE OPERATORS

console.log("----- TYPE OPERATORS -----");

let value: string | number = "Hello";

console.log("Type of value:", typeof value);

value = 100;

console.log("Type after change:", typeof value);


// 9. NULLISH COALESCING OPERATOR

console.log("----- NULLISH COALESCING -----");

let userName: string | null = null;

let displayName: string = userName ?? "Guest";

console.log("Display Name:", displayName);


// 10. OPTIONAL CHAINING

console.log("----- OPTIONAL CHAINING -----");

type User = {
    name: string;
    address?: {
        city: string;
    };
};

let user: User = {
    name: "Neeraj"
};

console.log("User City:", user.address?.city);


// 11. BITWISE OPERATORS

console.log("----- BITWISE OPERATORS -----");

let p: number = 5;
let q: number = 3;

console.log("AND:", p & q);
console.log("OR:", p | q);
console.log("XOR:", p ^ q);
console.log("NOT:", ~p);
console.log("Left Shift:", p << 1);
console.log("Right Shift:", p >> 1);


// 12. IN OPERATOR

console.log("----- IN OPERATOR -----");

let product = {
    name: "Shoes",
    price: 2500
};

console.log("name exists:", "name" in product);
console.log("stock exists:", "stock" in product);


// 13. INSTANCEOF OPERATOR

console.log("----- INSTANCEOF OPERATOR -----");

let currentDate = new Date();

console.log(currentDate instanceof Date);


// 14. SPREAD OPERATOR

console.log("----- SPREAD OPERATOR -----");

let numbers1: number[] = [10, 20, 30];
let numbers2: number[] = [40, 50, 60];

let allNumbers = [...numbers1, ...numbers2];

console.log("Combined Array:", allNumbers);
