document.write("hello world");

document.write(a);

var a = 10;

document.write(a);



function greet() {
  document.write("Hello!");
 {var b =20;} 
  {
    document.write(b);
  }

}
greet();
if (a<0){
    document.write("hooooooy")
}
else if(a==10){
document.write(a)
}
else{
    document.write("heeeeeeeeeeeey")
}


let z ="hvfds";


switch (z){
    case"a":
         document.write("blaah");
    break;

    default:
        document.write("invalid charecter");
        break;

}


for(var i =1 ;i<=5;i++){
    document.write("<br>"+i);
}

var v=6;
while ( v<=12){
    document.write("<br>"+v);
    ++v;
}

var w=1;

do{
    document.write("<br>"+"hello")
    w++;
}
while(w<=10);


function muhammedNaisam(name){
    document.write("<br>"+"ٱلسَّلَامُ عَلَيْكُمْ"+"<br>"+name)
}

muhammedNaisam("hafis")


function sum1 (n1,n2) {
    document.write("<br>"+(n1+n2));
}
sum1(20,30)

function addition(m1,m2) {
    return m1+m2;
}

let result1 =  addition(50,50);

document.write("<br>"+result1);



//function with return 

function addNumbers(h, i) {
    let result = h + i;
    return result; // The result of the addition is returned
}

// Calling the function
let sum2 = addNumbers(5, 3);
document.write("The sum is:"+ sum2); // Output: The sum is: 8

//function without return

// function addNumbers(a, b) {
//     let result = a + b;
//     document.write("The result is:"+ result); // This only prints the result
// }

// // Calling the function 
// let sum = addNumbers(5, 3);
// document.write("The value stored is:"+ sum); // Output: The value stored is: undefined

var car = ["<br>"+"benz","swift","toyota",];
document.write(car)

car[2]= "honda";

document.write("<br>"+car[2]);  

document.write("<br>"+car.length);


car.push("BMW","JAQUAR");

let t = car.length;

for (let e=0; e<t ; ++e){
        document.write(car[e]+" ");
}


car.shift();

document.write("<br>"+car);

car.pop();

document.write("<br>"+car);

document.write("<br>"+car.at(2))

delete car [0];


document.write("<br>"+car); 

document.write(car[0]);

// dont use delete because the value stays undefined


//array concat 


const arr1 = ["Cecilie", "Lone"];
const arr2 = ["Emil", "Tobias", "Linus"];
const arr3 = ["Robin", "Morgan"];
const myChildren = arr1.concat(arr2, arr3);

document.write("<br>"+myChildren);


// strings also can be concatinated using this method

const arr4 = ["Emil", "Tobias", "Linus"];
const myChildren1 = arr1.concat("Peter"); 

document.write("<br>"+myChildren1) 



// Copy to index 2, all elements from index 0:
const fruits = ["Banana", "Orange", "Apple", "Mango"];
document.write("<br>"+fruits.copyWithin(2,0));



// Flattening an Array

// Flattening an array is the process of reducing the dimensionality of an array.
// Flattening is useful when you want to convert a multi-dimensional array into a one-dimensional array.



const myArr = [[1,2],[3,4],[5,6]];
const newArr = myArr.flat();

document.write("<br>"+newArr);



// array splice 
// The first parameter (2) defines the position where new elements should be added (spliced in).

// The second parameter (0) defines how many elements should be removed.

// The rest of the parameters ("Lemon" , "Kiwi") define the new elements to be added.

// The splice() method returns an array with the deleted items:



const fruits1 = ["Banana", "Orange", "Apple", "Mango"];
document.write("<br>"+fruits1) ;

var k = fruits1.splice(2, 1, "Lemon", "Kiwi");
document.write("<br>"+fruits1);

document.write("<br>"+k); // The splice() method returns an array with the deleted items:


// Using splice() to Remove Elements
const fruits2 = ["Banana", "Orange", "Apple", "Mango"];
document.write("<br>"+fruits2.splice(0, 1));




//  new to spliced method creates new array , but the old splice method alter the origiinal array


const months = ["Jan", "Feb", "Mar", "Apr"];
const spliced = months.toSpliced(0, 1);
document.write("<br>"+spliced);

// slice 

// according to the arguement given , if we give 2 it will remove 2 elements from the starting of array 
// The slice() method creates a new array.

// The slice() method does not remove any elements from the source array.



const fruits3 = ["Banana", "Orange", "Lemon", "Apple", "Mango"];
const citrus = fruits3.slice(1);
document.write("<br>"+citrus);

// with 2 arguements
// first arguement indicates how much elements could be removed 
// 2nd arguement indicates how much elements could be displayed from array it strats from the first element 


const fruits4 = ["Banana", "Orange", "Lemon", "Apple", "Mango"];
const citrus1 = fruits4.slice(1,4);
document.write("<br>"+citrus1+"<br>");

// JavaScript Array indexOf()
// The indexOf() method searches an array for an element value and returns its position.

const fruits5 = ["apple", "banana","orange","apple","grape","shamam"];
document.write(fruits5.indexOf("apple"));



// JavaScript Array lastIndexOf()
// Array.lastIndexOf() is the same as Array.indexOf(), but returns the position of the last occurrence of the specified element.

document.write("<br>"+fruits5.lastIndexOf("apple"));


// JavaScript Array includes()
// ECMAScript 2016 introduced Array.includes() to arrays. This allows us to check if an element is present in an array (including NaN, unlike indexOf)
// returns boolean value


document.write("<br>"+fruits5.includes("grape"));



// find():
// The find() method is used to locate the first element in an array that satisfies a given condition (provided as a callback function). Once it finds the first match, it stops searching and returns that element.

// Syntax:

// javascript

// array.find(callback(element, index, array), thisArg)
// Parameters:

// callback: A function to test each element. It takes three arguments:
// element: The current element being processed.
// index (optional): The index of the current element.
// array (optional): The entire array being traversed.
// thisArg (optional): Value to use as this when executing the callback.
// Return value:

// The first element that satisfies the condition.
// undefined if no elements satisfy the condition.
// Example:

// javascript

const numbers = [5, 12, 8, 130, 44];
const found = numbers.find(num => num > 10); // The find() method takes a callback function as its argument. This callback function determines the condition to locate an element in the array.This is an arrow function that checks if an element num is greater than 10.  

document.write("<br>"+found); // Output: 12


// findIndex():
// The findIndex() method works similarly to find(), but instead of returning the element, it returns the index of the first element that satisfies the condition.

// Syntax:

// javascript

// array.findIndex(callback(element, index, array), thisArg)
// Parameters:

// Same as find().
// Return value:

// The index of the first element that satisfies the condition.
// -1 if no elements satisfy the condition.




const numbers1 = [5, 12, 8, 130, 44];
const index1 = numbers1.findIndex(num => num > 10);
document.write("<br>"+index1); // Output: 1


// findLast() (Introduced in ECMAScript 2023):
// The findLast() method is similar to find(), but it searches the array from the end instead of the beginning. It returns the last element that satisfies the condition.


//starts searching from the end and take the first value 

// array.findLast(callback(element, index, array), thisArg)
// Parameters:

// Same as find().
// Return value:

// The last element that satisfies the condition.

// undefined if no elements satisfy the condition.


const numbers2 = [5, 12, 8, 130, 44];
const lastFound = numbers2.findLast(num => num > 10);
document.write("<br>"+lastFound); // Output: 44



// findLastIndex()?
// The findLastIndex() method is used to locate the index of the last element in an array that satisfies a given condition (provided as a callback function). It searches the array from right to left (starting from the end).



// array.findLastIndex(callback(element, index, array), thisArg)
// Parameters:

// callback: A function to test each element. It is invoked with three arguments:
// element: The current element being processed.
// index (optional): The index of the current element.
// array (optional): The entire array being traversed.
// thisArg (optional): A value to use as this inside the callback function.
// Return Value:

// Returns the index of the last element that satisfies the condition.
// Returns -1 if no element satisfies the condition.
// How Does It Work?
// The method starts searching the array from the end.
// It tests each element with the provided callback function.
// As soon as it finds an element that satisfies the condition, it stops and returns the index of that element.
// If no match is found, it returns -1.

const numbers3 = [5, 12, 8, 130, 44];

const lastIndex = numbers3.findLastIndex(num => num > 10);
document.write("<br>"+lastIndex); // Output: 4



// JavaScript Array toSorted() Method

// ES2023 added the toSorted() method as a safe way to sort an array without altering the original array.

// The difference between toSorted() and sort() is that the first method creates a new array, keeping the original array unchanged, while the last method alters the original array.

const months1 = ["Jan", "Feb", "Mar", "Apr"];
const sorted = months1.toSorted();



// JavaScript Array toReversed() Method
// ES2023 added the toReversed() method as a safe way to reverse an array without altering the original array.

// The difference between toReversed() and reverse() is that the first method creates a new array, keeping the original array unchanged, while the last method alters the original array.

const months2 = ["Jan", "Feb", "Mar", "Apr"];
const reversed = months2.toReversed();


// Numeric Sorting (Ascending Order):


const numbers4 = [40, 100, 1, 5, 25, 10];

// Sort in ascending order

numbers4.sort((a, b) => a - b);
document.write("<br>"+numbers4); // Output: [1, 5, 10, 25, 40, 100]


// Explanation:

// The sort() method compares two elements at a time using (a, b) => a - b.
// For each pair of numbers:
// If the result is negative (a - b < 0), a is sorted before b.
// If the result is positive (a - b > 0), b is sorted before a.
// If the result is 0, their positions remain unchanged.


// Numeric Sorting (Descending Order):


const numbers5 = [40, 100, 1, 5, 25, 10];


// Sort in descending order
numbers5.sort((a, b) => b - a);
document.write("<br>"+numbers5); // Output: [100, 40, 25, 10, 5, 1]

// Explanation:

// The comparison function (b - a) reverses the order:
// If b - a < 0, b is sorted before a.
// If b - a > 0, a is sorted before b.


document.write("<br>"+ new Date());


//Object 



const user = {
   name:"naisam",
   age : 22,
   place:"thrissur",
   proffesion:"Developer"


}

let {name,age,place,proffesion} = user  // destructured for accessing it easily 

document.write("<br>"+age)



// You can rename the variable while destructuring.

const user1 = {
    name: "Hafis",
    age: 25,
    
  };
  
  const { name: userName, age: userAge } = user1;
  
  document.write("<br>"+userName);  
  document.write("<br>"+userAge);  
 

//Similar to arrays, provide default values for missing properties.

const {ambition="Developer"} = user1
document.write("<br>"+ambition)



// Destructuring Arrays
// The values from an array can be extracted into separate variables.

const fruits6 = ["Apple", "Banana", "Cherry"];

// Destructure values into variables
const [first, second, third ] = fruits6;

document.write("<br>"+first);  // "Apple"
document.write("<br>"+second); // "Banana"
document.write("<br>"+third);  // "Cherry"
 

// You can skip unwanted elements in the array.



const colors = ["Red", "Green", "Blue", "Yellow"];

const [primary, , secondary] = colors;

document.write("<br>"+primary);   // "Red"
document.write("<br>"+secondary); // "Blue"


// You can set default values if the destructured value is undefined.

const numbers6 = [10, 20];

// Assign default values
const [h, m, j = 30] = numbers6;

document.write("<br>"+h); // 10
document.write("<br>"+m); // 20
document.write("<br>"+j); // 30


// Swapping Variables Destructuring allows for elegant swapping of variables.

let q=1,n=2,o=3;

[q,n,o]=[o,n,q];

document.write("<br>"+n);
document.write("<br>"+q);
document.write("<br>"+o);


// Function Parameters Destructuring is commonly used to handle function arguments.


function greet1( {name, age } ) {
    document.write("<br>"+`Hello, my name is ${name}, and I am ${age} years old.`);
  }
  
  const person = { name: "Alice", age: 22 };
  greet1(person);



//   Extracting Data from APIs Destructuring is helpful in working with data from APIs.

const response = {
    status: 200,
    data: { id: 1, title: "Post Title", author: "Author Name" },
  };
  
  const {
    status,data: { title, author },
  } = response;
  
  document.write("<br>"+status); // 200
  document.write("<br>"+title);  // "Post Title"
  document.write("<br>"+author); // "Author Name"


  // Destructuring  String

let name1 = "W3Schools";


let [a1, a2, a3, a4, a5] = name1;

document.write("<br>"+a1,a2);


// Arrow Function   

let naisam = (j,k ) =>  j*k;
document.write("<br>"+naisam(20,5));


// For finding square of number
// Single Parameter (No Parentheses)

const square = num => num*num;

document.write("<br>"+square(5))

// No Parameters    

const sayHi = () => "Hi there!";

document.write("<br>"+sayHi()); // "Hi there!"    


// With Multiple Statements
// Use curly braces {} and return for multiple lines.


const sum3 = (a, b) => {
  const result2 = a + b;
  return result2;
};

document.write("<br>"+sum3(3, 4)); // 7

// Use Cases
// Short callback functions.
// Array methods like map, filter, reduce.


const nums = [1, 2, 3];
const doubled = nums.map(num => num * 2);

document.write("<br>"+doubled); // [2, 4, 6]



// filter(): Filtering Arrays
// The filter() method is used to extract elements from an array that meet a specific condition. It does not modify the original array but returns a new array with the filtered elements.

// Key Points:

// Condition-based: Each element is tested using a callback function that returns true or false.
// Return Value: A new array with elements for which the condition is true.
// Non-destructive: Original array remains unchanged.


// array.filter(callback(element, index, array))
// Example 1: Filter odd numbers



const numbers7 = [1, 2, 3, 4, 5, 6];
const oddNumbers = numbers7.filter(num => num % 2 !== 0);
document.write("<br>"+oddNumbers); // Output: [1, 3, 5]


// Example 2: Filter words longer than 3 characters

const words = ['apple', 'bat', 'cat', 'dog', 'elephant'];
const longWords = words.filter(word => word.length > 3);
document.write("<br>"+longWords); // Output: ['apple', 'elephant']
// Real-world Use Case:
// Filter active users from a list of user objects:

const users2 = [
  { name: 'Alice', active: true },
  { name: 'Bob', active: false },
  { name: 'Charlie', active: true }
];
const activeUsers = users2.filter(user => user.active);
document.write("<br>"+activeUsers);
// Output: [{ name: 'Alice', active: true }, { name: 'Charlie', active: true }]



// reduce(): Reducing Arrays
// The reduce() method takes an array and reduces it to a single value (e.g., sum, product, object, etc.). It applies a callback function to each element in the array, carrying over an accumulator that stores the intermediate result.

// Key Points:

// Flexible: Can compute sums, averages, flatten arrays, or even build objects.
// Initial Value: Starts with an optional initial value for the accumulator.
// Single Value: Always reduces the array to a single output



// array.reduce(callback(accumulator, currentValue, index, array), initialValue)

// Example 1: Calculate the sum of numbers



const numbers8 = [1, 2, 3, 4];
const sum = numbers8.reduce((acc, num) => acc + num, 0);
document.write("<br>"+sum); // Output: 10

// Example 2: Flatten a nested array



const nested = [[1, 2], [3, 4], [5]];
const flattened = nested.reduce((acc, arr) => acc.concat(arr), []);
document.write("<br>"+flattened); // Output: [1, 2, 3, 4, 5]

// Example 3: Count occurrences of items



const fruits8 = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
const count = fruits8.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
document.write("<br>"+count);

// Output: { apple: 3, banana: 2, orange: 1 }

// Real-world Use Case:
// Calculate total price of items in a shopping cart:


const cart = [
  { item: 'Laptop', price: 1000 },
  { item: 'Mouse', price: 50 },
  { item: 'Keyboard', price: 100 }
];
const total = cart.reduce((acc, product) => acc + product.price, 0);
document.write("<br>"+total); // Output: 1150




// Hoisting
// Definition: Hoisting is JavaScript's default behavior of moving declarations to the top of the scope (script or function). This means you can use variables and functions before you declare them.

// Key points:

// Only declarations (not initializations) are hoisted.
// Functions are fully hoisted, but variables declared with var are hoisted as undefined.
// Example:


// Hoisting with var
document.write("<br>"+a6); // Output: undefined
var a6 = 5;

// Hoisting with function
sayHello(); // Output: Hello, world!
function sayHello() {
    document.write("<br>"+"Hello, world!");
}

// Let and const (not hoisted like var)
  // document.write("<br>"+b); // Error: Cannot access 'b' before initialization
  // let b = 10;

  

// Higher-Order Function
// Definition: A higher-order function is a function that either:

// Takes another function as an argument, or
// Returns a function.
// Key points:

// Common in functional programming.
// Examples: map, filter, reduce.



// Higher-order function that takes another function as an argument
function calculate(a, b, operation) {
    return operation(a, b);
}

const sum7 = (x, y) => x + y;
const product = (x, y) => x * y;

console.log(calculate(5, 10, sum7));     // Output: 15
console.log(calculate(5, 10, product)); // Output: 50


// Pure Function
// Definition: A pure function always produces the same output for the same input and does not have side effects (e.g., modifying global variables).

// Key points:

// Makes code predictable and testable.
// Does not rely on or alter external state.
Example:



// Pure function
function add(a, b) {
    return a + b; // Always returns the same output for given inputs
}

// Impure function
let count2 = 0;
function increment() {
    count2++; // Modifies external state
}


// Prototype
// Definition: In JavaScript, every object has a prototype. Prototypes allow you to add properties and methods to objects that are shared across instances.

// Key points:

// JavaScript uses prototypal inheritance.
// Objects inherit from their prototype.
// Example:



function Person (name) {
    this.name = name;
}

Person.prototype.sayHello = function() {
    console.log(`Hello, my name is ${this.name}`);
};

const john = new Person("John");
john.sayHello(); // Output: Hello, my name is John


// Closure 


// A closure happens when a function remembers the variables outside of it (from its surrounding scope), even after that outer scope is done running.

// Think of it as a backpack: when a function is created inside another function, it takes a "backpack" with it. This backpack contains the variables from the outer function, so the inner function can use them later.





function outer() {
    let count = 0; // This variable is in the backpack

    return function inner() {
        count++; // The inner function remembers 'count'
        console.log(count);
    };
}

const counter = outer(); // 'outer' runs and returns 'inner'
counter(); // Output: 1
counter(); // Output: 2

// Even though outer() is finished, inner() still remembers count because of the closure.




// Prototype

// Imagine you are creating a blueprint (constructor function) for animals. Each animal has a name and type, but you want all animals to share the ability to speak.

// Instead of creating a new speak function for every animal object (which wastes memory), you define it on the prototype.





function Animal(name, type) {
    this.name = name; // Each animal gets its own name
    this.type = type; // Each animal gets its own type
}

// Add a method to the prototype (shared by all Animal objects)
Animal.prototype.speak = function() {
    console.log(`I am a ${this.type} and my name is ${this.name}.`);
};

// Create new animals
const dog = new Animal("Buddy", "Dog");
const cat = new Animal("Whiskers", "Cat");

// Call the shared speak method
dog.speak(); // Output: I am a Dog and my name is Buddy.
cat.speak(); // Output: I am a Cat and my name is Whiskers.



// The speak method is stored in the Animal.prototype.
// Both dog and cat share the same speak method. This saves memory and makes the code efficient.
// Prototype Chain:

// When you call dog.speak(), JavaScript first looks for the speak method on the dog object itself.
// If it doesn’t find it there, it checks the Animal.prototype.
// Adding More Methods to the Prototype: You can keep adding new methods to the Animal.prototype without affecting the existing objects. For example:



Animal.prototype.eat = function(food) {
    console.log(`${this.name} is eating ${food}.`);
};

dog.eat("bone"); // Output: Buddy is eating bone.
cat.eat("fish"); // Output: Whiskers is eating fish.


// This makes prototypes very powerful for creating objects that share behaviors without duplicating code.



// localStorage

// Persists even after the browser is closed.
// Save data you want to keep (e.g., user settings).	
// ~5MB

// sessionStorage

// Cleared when the tab or browser is closed.
// Temporary data (e.g., ongoing tasks).
// ~5MB



function sayHello(greeting,well) {
    console.log(`${greeting} ${well}, I am ${this.name} i'm from ${this.place}`);
}

const person1 = { name: "Alice", place:"florida" };
const person2 = { name: "Bob" ,place:"US"};


// call:
// What it does: Runs the function immediately and lets you set this.
// How to use: Pass the object you want as this and the arguments one by one.

sayHello.call(person1, "Hi","here"); // Output: Hi, I am Alice
sayHello.call(person2, "Hello","here"); // Output: Hello, I am Bob


// apply:
// What it does: Same as call, but you pass arguments as an array.
// How to use: Pass the object as this and arguments inside an array.

sayHello.apply(person1, ["Hey","here"]); // Output: Hi, I am Alice
sayHello.apply(person2, ["Hello","here"]); // Output: Hello, I am Bob


// bind:
// What it does: Does NOT run the function immediately. Instead, it creates a new function with this permanently set to the object you choose.
// How to use: Use bind to create a new version of the function, and then call it later.


const sayHelloToAlice = sayHello.bind(person1, "Hey","here");
const sayHelloToBob = sayHello.bind(person2, "Hi","here");

sayHelloToAlice(); // Output: Hey, I am Alice
sayHelloToBob();   // Output: Hi, I am Bob



// In Short:
// call: "Call this function now and use this object as this."
// apply: "Call this function now and use this object as this, but pass arguments as an array."
// bind: "Don't call the function now. Instead, create a new function that always uses this object as this when called later."









    