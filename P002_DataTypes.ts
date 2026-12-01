/*
Type Inference
========================
It is typescript property
-even though you have not declare any data type for variable internally, 
typescript recognizes based on assigned value

variable
=============
Keyword variableName: Datatype= value
let id:number=100;

Datatypes
===========
1. Primititve
    1. number
    2. boolean
    3. string
    4. undefined
    5. null
    6. biginit
    7. symbol
2. NonPrimitive
    object
    Array

TypeScript
==============
anyu, unknown, void, never
*/


console.log("Lets Learn Datatypes in Typescript-------------------")

//1. number
let age:number=22;
let timeout:number=30000;
//age="abcd" ////Type 'string' is not assignable to type 'number'

let statusCode:number=200;
console.log("Age is "+age)
console.log("timeout is ",timeout)
console.log(`status coe is: ${statusCode}`)

console.log(typeof statusCode)

console.log("----------------")
//boolean true/false
let isActive:boolean=true;
let paymentCompleted:boolean=false;
console.log(`are students active ${isActive}`)
console.log("Is payment comleted: "+paymentCompleted)
console.log(typeof paymentCompleted)

console.log("-------------------")
let emailId:string='test123@gmail.com'
console.log(`Email id is: ${emailId}`)
console.log(typeof emailId);

console.log("------------------------")
//null: intentionally null value is empty
let browserName=null;
console.log(`browser name is ${browserName}`)
console.log(typeof browserName) //object

console.log("------------------------")
//undefined:variable declared without assignment, then type and value is undefined
let browserVersion;
console.log(`browser version is ${browserVersion}`)
console.log(typeof browserVersion) //undefined

/*
1 any
================
-Typescript allowed almost any type of data. use it sparingly . type 'unknown' is a safter option

Usecase:
-for dynamic data
-API scenarios
-File data reading
*/

let bookingId: any;
bookingId=1234
bookingId="abcd"
bookingId=true
bookingId=null
console.log(`bookingId is: ${bookingId}`) //null

/*
should not do any for const variable since redeclaration is not allowed. 
const studentId:any=101; //'const' declarations must be initialized.
//studentId=1234
console.log(`studentId is: ${studentId}`) 
*/

let x:any='10';
let n:number=x; //allowed since x:any
console.log(x);
console.log(n)

if(typeof x === 'number')
{
    console.log(typeof x) //number
}
else
{
    console.log(typeof n)
}

/*
unknown
==============
- It is typescript data type where type is unknown, we can use it
- It is safer than anytype
It will maintain type safety

Usecases:
-API response- response or external data where we are not sure of the type of data 
 
*/
console.log("-----------------------")
let responseData:unknown;
console.log(typeof responseData); //undefined

responseData=1234;
responseData="API response"
console.log(typeof responseData); //string

//let y:string=responseData //Type 'unknown' is not assignable to type 'string'

/*
Union Type
==================
(|)
string|number
assign two types of datatypes to variable
*/

let postalCode:string|number;
postalCode=311107;
postalCode="11223";
//postalCode=true  //Type 'boolean' is not assignable to type 'string | number'.
postalCode="true"

console.log("--------Function with Return Type and parameters--------------")

function additon(num1:number,num2:number):number
{
    return num1+num2
}
console.log(additon(10,200))


//void is return type : funtion doesn't return anything
function greet():void
{
    console.log("Hello")
}
greet()

function getPostalCode(code:string|number):void

{
    console.log("Postal Code is "+code)
}

//call
getPostalCode("555555")
getPostalCode(555555)
//getPostalCode(true) // argument of type 'boolean' is not assignable to parameter of type 'string' 'number

function getAppTitle():string
{
    return "Application title"
}

let title = getAppTitle()
console.log("Title is: "+title)

/*

never
=============
-it is applicable to funciton
-it is return type of function
-when function throws error or function never execute completly that time
 we can specify return type as never

 To design custom utiltiy which throws error, there we use never type

 In Js and Ts, we have Error Interface
 ========================================
 throw keyword used to throw new Error
*/

function throwElementError():never
{
    throw new Error("Expected element is not found");
}
//throwElementError()

//scenario: find hyperlink

function testForLink(ele:string)
{
    if(ele==='hyperlink')
    {
         console.log("click on hyperlink");

    }
    else
    {
        throwElementError();

    }
   
}
//call
testForLink("hyperlink");
testForLink("button") // will call throwElementError() function