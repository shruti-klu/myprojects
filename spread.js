// FRONTEND DEVELOPMENT - MODULE 2
// Topic: Spread Operator with Arrays

// Example 1: Copying an array
console.log("1. COPYING AN ARRAY");

const fruits1 = ["Apple", "Banana", "Mango"];
const fruits2 = [...fruits1];

console.log("Original Array:", fruits1);
console.log("Copied Array:", fruits2);

// Example 2: Combining two arrays
console.log("\n2. COMBINING TWO ARRAYS");

const a = [10, 20, 30];
const b = [40, 50, 60];
const result = [...a, ...b];

console.log("Array A:", a);
console.log("Array B:", b);
console.log("Combined Array:", result);

// Example 3: Adding elements to an array
console.log("\n3. ADDING ELEMENTS TO AN ARRAY");

const numbers = [20, 30, 40];
const updatedNumbers = [10, ...numbers, 50];

console.log("Original Array:", numbers);
console.log("Updated Array:", updatedNumbers);

// Example 4: Finding maximum and minimum values
console.log("\n4. MAXIMUM AND MINIMUM VALUES");

const marks = [75, 90, 85, 60, 95];

console.log("Marks:", marks);
console.log("Maximum Marks:", Math.max(...marks));
console.log("Minimum Marks:", Math.min(...marks));

// Example 5: Copying and modifying an array
console.log("\n5. COPYING AND MODIFYING");

const original = ["HTML", "CSS", "JavaScript"];
const updated = [...original, "React"];

console.log("Original Subjects:", original);
console.log("Updated Subjects:", updated);