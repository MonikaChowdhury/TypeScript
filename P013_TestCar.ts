import { Car } from "./P011_inheritance.js";
import { BMW } from "./P012_BMW.js";
import { audi } from "./P014_Audi.js";

//object
console.log("Scenario1: Parent class reference and paranet class object: Parent class methods");

let c1:Car=new Car();
//c1 is reference and right side is the parent class

c1.start(); //individual method
c1.refuel(); //individual method
c1.stop(); //individual method

console.log("Scenario2: child class reference and child class object: Parent class +child class methods");


let b1:BMW=new BMW();
b1.start(); //inherited method
b1.stop(); //inherited method
b1.autoEngine(); //individual method

//this is used in data structure. only parent class are inherited. 
console.log("Scenario3: Parent class reference and child class object: Parent class methods");

let c2:Car=new BMW();

c2.start(); //individual 
c2.refuel(); //individual 
c2.stop(); //individual 

console.log("-----------------------");
let c3:Car=new audi();
c3.refuel();
c3.stop();
c3.stop();
c3.breakFeature(); 



//child class reference and parent class object not valid
//let b2:BMW=new Car() //Property 'autoEngine' is missing in type 'Car' but required in type 'BMW'.

