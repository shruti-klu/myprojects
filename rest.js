// Rest Operator Examples

// Example 1: Collecting multiple arguments
function display(...numbers) {

    console.log("Numbers:", numbers);

}

display(10, 20, 30, 40);


// Example 2: Adding multiple numbers
function add(...numbers) {

    let total = 0;

    for (let n of numbers) {
        total = total + n;
    }

    console.log("Total:", total);

}

add(10, 20, 30, 40, 50);


// Example 3: Rest with normal parameters
function studentDetails(name, ...subjects) {

    console.log("Student Name:", name);
    console.log("Subjects:", subjects);

}

studentDetails("Ravi", "Java", "Python", "JavaScript");


// Example 4: Rest in array destructuring
let marks = [80, 75, 90, 85, 95];

let [first, second, ...remaining] = marks;

console.log("First Mark:", first);
console.log("Second Mark:", second);
console.log("Remaining Marks:", remaining);