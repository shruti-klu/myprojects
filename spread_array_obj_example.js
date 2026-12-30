// Spread Operator Examples

// Example 1: Copying an array
let a = [10, 20, 30];

let b = [...a];

console.log("Original Array:", a);
console.log("Copied Array:", b);


// Example 2: Combining two arrays
let x = [1, 2, 3];
let y = [4, 5, 6];

let z = [...x, ...y];

console.log("Combined Array:", z);


// Example 3: Adding new elements
let numbers = [10, 20, 30];

let newNumbers = [...numbers, 40, 50];

console.log("New Array:", newNumbers);


// Example 4: Spread with Objects
let student = {
    name: "Ravi",
    age: 20
};

let newStudent = {
    ...student,
    city: "Vijayawada"
};

console.log("Student Details:", newStudent);
