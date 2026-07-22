// 1. Convert the string "123" to a number and add 7.
const str = "123";
console.log(Number(str) + 7);


// 2. Check if the given variable is falsy and return "Invalid" if it is.
function checkFalsy(value) {
    return !value ? "Invalid" : "Valid";
}

console.log(checkFalsy(0));


// 3. Print odd numbers between 1 and 10 using continue.
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue;
    console.log(i);
}



// 4. Return only even numbers using filter.
const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter(num => num % 2 === 0);

console.log(evenNumbers);


// 5. Merge two arrays using the spread operator.
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const merged = [...arr1, ...arr2];
console.log(merged);


// 6. Return the day of the week using switch.
function getDay(day) {
    switch (day) {
        case 1: return "Sunday";
        case 2: return "Monday";
        case 3: return "Tuesday";
        case 4: return "Wednesday";
        case 5: return "Thursday";
        case 6: return "Friday";
        case 7: return "Saturday";
    }
}

console.log(getDay(2));


// 7. Return string lengths using map.
const words = ["a", "ab", "abc"];

const lengths = words.map(word => word.length);
console.log(lengths);


// 8. Check if a number is divisible by 3 and 5.
function checkDivisible(num) {
    if (num % 3 === 0 && num % 5 === 0) {
        return "Divisible by both";
    }
    return "Not";
}
console.log(checkDivisible(15));


// 9. Arrow function to return the square of a number.
const square = num => num * num;

console.log(square(5));


// 10. Destructure an object and return a formatted string.
function info({ name, age }) {
    return `${name} is ${age} years old`;
}

const person = { name: "John", age: 25 };

console.log(info(person));


// 11. Return the sum of multiple parameters.
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3, 4, 5));


// 12. Return a promise that resolves after 3 seconds.
function Prom() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });
}

Prom().then(result => console.log(result));



// 13. Find the largest number in an array.
function Largest(arr) {
    let largest = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }

    return largest;
}

console.log(Largest([1, 3, 7, 2, 4]));


// 14. Return only the keys of an object.
function getKeys(obj) {
    return Object.keys(obj);
}

console.log(getKeys({ name: "John", age: 30 }));



// 15. Split a string into an array of words.
function splitWords(str) {
    return str.split(" ");
}

console.log(splitWords("The quick brown fox"));


//****************************************************************************************** */

//1-difference between forEach and for...of?
 -for...of support using break, continue, and await but forEach() don't support 
   --forEach() use with array methonds but for..of use with any object like arrays, strings, maps, sets



//2-What is hoisting and what is the Temporal Dead Zone
-behavior of moving variable and function declarations to the top of their scope before execution
-variables declared with let and const are cannot be accessed before their declaration.

console.log(a);
let a = 10;


//3-What are the main differences between == and ===?

-== compare only the value even thay are diffrent datatypes
-=== compare the value and the datatypes



//4-Explain how try...catch works and why it is important in async operations

-try...catch is used to handle errors without stopping the program.



//5-What’s the difference between type conversion and coercion
-type Conversion change the datatype explicitly like Number("123");  and String(100);
-Type Coercion change datatype implicitly like console.log("5"+5);
