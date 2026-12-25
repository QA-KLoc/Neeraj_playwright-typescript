let employeeName = "  neeraj kumar  ";

console.log("Original Name:", employeeName);

// Convert to uppercase
console.log("Uppercase:", employeeName.toUpperCase());

// Convert to lowercase
console.log("Lowercase:", employeeName.toLowerCase());

// Remove extra spaces
console.log("Trimmed Name:", employeeName.trim());

// Get the length of string
console.log("Name Length:", employeeName.trim().length);

// Check if name contains a word
console.log("Includes neeraj:", employeeName.includes("neeraj"));

// Replace a word
console.log("Replace Name:", employeeName.replace("neeraj", "Rahul"));

// Extract part of a string
console.log("First Name:", employeeName.trim().slice(0, 6));

// Check whether string starts with a particular word
console.log("Starts with neeraj:", employeeName.trim().startsWith("neeraj"));

// Split full name into separate words
 fullName = "Neeraj Kumar";
let nameParts = fullName.split(" ");

console.log("First Name:", nameParts[0]);
console.log("Last Name:", nameParts[1]);