//Function
function greet (name){
    console.log(name)
}

greet("Hari")

function addition(x,y){
    return x+y
}
let sum=addition(5,10)
console.log(sum)

//Arrow function
const multiply =(x,y) => x*y

const divode = (x,y) =>{
    return x/y
}

const res1 = multiply(10,2)
console.log(res1)

const res2 = divide(10,2)
console.log(res2)

//Practise
//make a function with "function" keyword named average1
//that tae three paramters and returns their average
//make the same function using arrow function named average2 without scope
//make ther same function using arrow function named average3 with scope
//print all 3

function average1 (x,y,z){
    return (x+y+z)/3
}
let average =average1(1,2,3)
console.log(average)

const average2=(x,y,z)=>(x,y,z)/3

const average3=(x,y,z)=>{
    let avf=(x+y+z)/3
    return avg
}

//Callbacks
const callback1=(x,y,func)=>{
    console.log(x,y)
     let result=func(x,y)
    console.log("Result:",result)
   return result
}

const func1=(x,y)=>x+y
let result=callback1(5,10,func1)
//function that takes function as parameter
console.log(result)

let res4 =callback1(20,5,(x,y)=>x-y)
console.log(res4)

let res5 = callback1(20,30,(x,y)=>{
    return x*y
})

function divide2(x,y){
    return x/y
}

callback1(100,20,divide2)

//pracrise 
//make a function named userStatus that takes 2 parameters
//first parameter is a string username
//second paramternis a callback function that takes username as parameter
//make 2 function to pass in the callback
//first function is named as Admib that return true if username is "admin",else false
//second function is named isGuest that returns true if username is "guest",else false
//call userStatus with different usernames and both function and print the reults

const userStatus = (username,func)=>{
    const status=func(username)
    return status
}
function isAdmin(username){
    return username === "admin"
}
const isGuest = (username)=>username ==="guest"

const status1 =userStatus("admin",isAdmin)
const status2 =userStatus("guest",isAdmin)
const status3 =userStatus("guest",isGuest)
console.log(status1,status2,status3)

//closure
function outerFunction(outerVariable){
    console.log("Outer Function Variable:",outerVariable)
    return function innerFunctio(innerVariable){
        console.log("outer Variable:"outervariable)
        console.log("Inner Variable:"innerVariable)
    }
}
//a function returning another function
//that preserves the outer function variable
const newFunction=outerFunction("outsude")
newFunction("inside")

//Practise
//make a function studentRecord that takes a parameter name,age
//inside srudentRecord make anorher funtion addMarks that takes a parameter
//(science,math,english)
//addMarks should print the name,age and marks and
//studentRecord should return addmarks function
//call studentRecord with different names and store the returned function
const studentRecodd(name,age) =>{

const addmarks(science,math,english)=>{
    const average =(science+math+english)/3
    console.log(name,age,average)
}
return addmarks
}
const student1=studentRecord("Hari",22)
student1(90,80,70)

const student2=studentRecord("Himani",21)
student2(85,75,95)








