// ex 2
const name = "Kevin";
let age = 20;
const favouriteAnimal = "Tiger";

console.log(name);
console.log(age);
console.log(favouriteAnimal);

console.log("My name is " + name + ", I am " + age + " years old and my favourite animal is " + favouriteAnimal + ".");

// ex 3

const userName = prompt("Enter your name:");
console.log("Hello " + userName + ", welcome to javascript!");

//ex 4
const userAge = prompt("Enter your age:");

if (userAge >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}

//ex 5
function greetUser(name) {  
    console.log("Hello " + name + "!");
}

greetUser(userName);

//ex 6

const messageButton = document.getElementById("messageButton");

messageButton.addEventListener("click", function() {
    alert("JavaScript works!");
});