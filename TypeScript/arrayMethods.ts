// List of products
let products: string[] = [
    "Laptop",
    "Mobile",
    "Keyboard",
    "Mouse",
    "Monitor"
];

// Display original products
console.log("Product List:", products);

// Add a new product
products.push("Headphones");
console.log("After Adding:", products);

// Remove the last product
products.pop();
console.log("After Removing Last Product:", products);

// Add product at the beginning
products.unshift("Tablet");
console.log("After Adding at Beginning:", products);

// Remove the first product
products.shift();
console.log("After Removing First Product:", products);

// Check if a product exists
console.log("Is Laptop Available?", products.includes("Laptop"));

// Find index of a product
console.log("Laptop Index:", products.indexOf("Laptop"));

// Filter products with more than 5 characters
let filteredProducts = products.filter(product => product.length > 5);
console.log("Filtered Products:", filteredProducts);

// Convert product names to uppercase
let upperCaseProducts = products.map(product => product.toUpperCase());
console.log("Uppercase Products:", upperCaseProducts);

// Iterate through all products
products.forEach(product => {
    console.log("Product Name:", product);
});

// Sort products alphabetically
products.sort();
console.log("Sorted Products:", products);

// Reverse product order
products.reverse();
console.log("Reversed Products:", products);

// Count total products
console.log("Total Products:", products.length);