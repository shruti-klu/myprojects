// 1. Employee Object
const employee = {
    id: 101,
    name: "Rahul",
    department: "IT"
};

const { id, name, department } = employee;

document.getElementById("employee").innerHTML =
    id + " " + name + " " + department;

console.log(id, name, department);


// 2. Subject Array
const subjects = ["Java", "Python", "DBMS", "Maths"];

const [s1, s2, s3, s4] = subjects;

document.getElementById("subjects").innerHTML =
    s1 + ", " + s2 + ", " + s3 + ", " + s4;

console.log(s1, s2, s3, s4);


// 3. Product Object
const product = {
    productName: "Laptop",
    price: 50000,
    quantity: 2
};

const { productName, price, quantity } = product;

document.getElementById("product").innerHTML =
    productName + " - " + price + " - " + quantity;

console.log(productName, price, quantity);


// 4. First Three Numbers
const numbers = [10, 20, 30, 40, 50];

const [a, b, c] = numbers;

document.getElementById("numbers").innerHTML =
    a + ", " + b + ", " + c;

console.log(a, b, c);


// 5. Student Details
const student = {
    name: "Anil",
    age: 20
};

const marks = [85, 90, 95];

const { name: studentName, age } = student;
const [maths, science, computers] = marks;

document.getElementById("student").innerHTML =
    studentName + ", Age: " + age +
    "<br>Maths: " + maths +
    "<br>Science: " + science +
    "<br>Computers: " + computers;

console.log(studentName);
console.log(age);
console.log(maths);
console.log(science);
console.log(computers);