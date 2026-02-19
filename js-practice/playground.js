//Semicolon can be added or ignored at the end of the lines
//In JS, there is no restriction of datatype so no need to mention datatype
//This concept is called "callback function in js"
//When you pass a function as a parameter in another that function is called callback function
//Destructuring in JS: A convenient way of extracting multiple values from data stored in objects and arrays.


//Array destructuring
const languages=["JAVASCRIPT","PYTHON","C++"]
//To extract the specific element from an array:
const [first,second]=languages
//printing messages
console.log(`First: ${first} , Second: ${second}`) 
//`` opertor is mostly used to create string in JS ('' and "" can also be used)


//Another example of array destructing
const colors=["LIGHTBLUE","DARKBLUE","NAVYBLUE"]
const[c1,c2,c3]=colors
console.log(c1,c2,c3)


//Skipping values using comma separator to skip
const marks=[10,37,77]
const[,science,maths]=marks
console.log(science,maths)


//We can create object directly in JS without making any class
//Object in JS
const student={
    name:"HS",
    course:"B-TECH",
    year:2026
}
//printing messages
console.log(student)
//Object destructuring
const{course,name}=student
//Altough changing the order of assignment will not change the values in the output
console.log(`Name: ${name} , Course: ${course}`)


//Default values in destructuring
const scores=[100]
const[chemistry,physics=99]=scores
console.log(chemistry,physics)


//Renaming variables
const user={username:`I AM DK`}
const{username:uname}=user
console.log(uname)

//Traditional function (Traditional approach)
function add(a,b){
    return a+b
}
console.log(`Sum using traditional method:`,add(37,10))


//Arrow function (Modern javascript function style)
const addarrow=(a,b)=>a+b
console.log(`Sum using modern (arrow) method:`,addarrow(37,10))
//Agar function ek hi value return krr ya ek hi argument use krna ho toh bina parenthesis use liye aur curly braces use kiye likh sakte hai.
//1)Arrow function with single argument
const greets=name=>`Namaste `+name
console.log(greets(`HS`))
//2)Arrow function with multiple arguments
const greet=(name)=>{
    let greeting=`Welcome to playground.js, `
    return greeting+name
}
//Always remember to use return keyword when you have multiple statments in the function body otherwise it will return undefined.
console.log(greet(`HS`))


//Function parameter destructuring
//Importance in implementation of reactjs proops
const printstudent=({sName,sRoll})=>{console.log(sName,sRoll)}
//Calling function
printstudent({sName:`HS`,sRoll:37})
//To print call: node playground.js in the terminal