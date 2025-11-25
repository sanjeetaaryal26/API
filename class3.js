//Array and object 
const arr = [1,2,3,4,5]
const arr2 = [true,undefined,"hello",10,200.22,null]
//data types are not restricted in JS arrays
const arr3 = [...arr,10]
//spread operator to copy elements from one array to another
const arr4 = [...arr, ...arr2]
//spread operator to merge two arrays 
console.log(arr4)
console.log(arr[0])//accessing first element (index)
console.log(arr.at(0))
console.log(arr.length)//size
arr.push(6)//add element at the end 
console.log(arr)
arr.pop()//remove last element->6
console.log(arr)
arr.unshift(10)//add in front 
arr.shift()//remove from front

//Iterate an array 
for(let i=0; i<arr.length; i++){
    console.log('Index ${i}:',arr[i])
}
for(const index in arr){
    console.log("Index:",index)

}//loop with index
for(const element of arr){
    console.log("Element:",element)

}//loop with element 

//objects
const person = {
    name:"Hari",
    age: 30,
    "isAdmin":false,
    hobbies:["reading","gaming","coding"],
    address:{
        street:"Mahakavi marga",
        city:"Kathmandu",
        zip:"44600"
    }
}
console.log(person)
console.log(person.age)
console.log(person["age"])
console.log(person.isAdmin)
console.log(person.hobbies[0])
//nullcheck
console.log(person.salary)//undefined
//console.log(person.salary.money)//error
console.log(person.salary?.money)//undefined
console.log(person.address?.country ??"Nepal")

//forEach, map, filter , reduce
let numArr = [10,20,30,40,50]
//forEach -iterate array 
numArr.forEach(
    (element,index) =>{
        console.log(`Index ${index}:`,element)
    }//callback function
)
numArr.forEach(elem =>console.log(elem))
//no need of return statement in forEach 

//map - transform array 
//numArr = [10,20,30,40,50]
const squaredArr = numArr.map(
    (element, index)=>{
        console.log(index)//same as foreach
        return element*element//return new value 
    }
)

//map returns a new array 
console.log("Original Array:",numArr)
console.log("Squared Array:",squaredArr)
console.log("Increment Array:",numArr.map(elem => elem + 10))

let names = ['Parash','Sita','Gita','Ram']
let comonents = names.map(
    (element, index)=>`<li>${index+1}${element}</li>`
)
console.log(components)

let filteredNumbers = numArr.filter(
    (element)=>element > 25
)//return new array 
console.log("Filtered Numbers:",filteredNumbers)

//reduce - accumulate array values to a single value 
let totalNumber = numArr.reduce(
    (accumulator , currentValue)=>accumulator + currentValue,//each iteration
)
//accumulator starts from 0 and adds on currentValue,currentValue is each element of array 
console.log("Total Number:",totalNuber)

//practice
//const cart =[
// {name:"Milk",category:"grocery",price:2.5,qty:2,inStock:true},
//{name:"Shampoo",category:"personal-carre",price:5.0,qty:1.inStock:true}
//{name:"Bread",category:"grocery",price:1.8,qty:3,instock:false}];
//1.use filter to keep only instock grocery items'
//2.use map to transform each kept item into{name,aty,linetotal}
//where linetotal=price*qty
//3.Use reduce to compute the grandTotal cost of the hept items.

const cart =[
{name:"Milk",category:"grocery",price:2.5,qty:2,inStock:true},
{name:"Shampoo",category:"personal-carre",price:5.0,qty:1,inStock:true},
{name:"Bread",category:"grocery",price:1.8,qty:3,instock:false}];

//cart.filter(item => item.inStock == true) 


