//class and object OOP
class Person{
    static species="Human"
    constructor(name,age){
        this.name= name;
        this.age= age 
        
    }

    set name(newName){
        this.name= newName
    }

    get getname(){
        return this.name
    }

    greet(){
        console.log(`Hello,my name is ${this.name}and I am ${this.age}years old.`)
    }
}
Person.info()
const person1 = new Person("Hari",30)
person1.setName = "New Name"
console.log(person1.getName)

class Student extends Person{
    constructor(name,age,studentId){
        super(name,age)//call parent constructor
        this.studentId = studentId
    }
    study(){
        console.log(`${this.name}is studying.`)
    }

}
const student1 = new Student("Sita",20,"S123")
student1.greet()
student1.study()

const string1 ='Single quoted'
const string2 ='Double quoted'
let value =43
const string3 = `Backtick quoted ${false}${value}
Multi-line string`
//template literal 

//Create a class called Car with
//properties name,model and year.
//Include a method displayInfo that prints the car's details.
//make 3 object of Car class
//make an array of cars =[obj1,obj2,obj3]
//1.obj1 =new Car("Toyota","Camry",2020)
//2.obj2 = new Car("Honda","Civic",2019)
//3.obj3 = new Car("Ford","Mustang",2021)
//using filter,filter the objects which year>2019
//using map,crete an new object 
//{name,model,condition:"New"or"old}if year>2020}

class Car{
     constructor(name,model,year){
        this.name = name;
        this.model = model;
        this.year = year;
    }
    displayInfo(){
        console.log(this.name)
    }
}
const car1 = new Car("Toyata","Camry",2020)
const car2 = new Car("Honda","Civic",2019)
const car3 = new Car("Ford","Mustang",2021)
const cars = [car1,car2,car3]
const filteredCar = cars.filter(
    (car) => car.year > 2019
)
const transformedCar = filteredCar.map(
    (elem) => {
        return{
            name: elem.name,
            model: elem.model,
            condition: elem.year > 2020 ? "New" : "Old"
        }
    }
)
console.log(transformedCar)



