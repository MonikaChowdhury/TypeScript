/*
funciton
return type
parameter passing
callback function
async behavior
Mthod Overloading not supported both in Js and TS
*/

//funciton declaration
function test1():void //0 parameters
{
    let num1=100;
    let num2=102;

    console.log(num1+num2);
        
}
test1()
console.log(typeof test1); //function
console.log("function Name: "+test1.name); //test1

console.log("------------------------");

//Anonymous function
let test2=function():void
{
    console.log("Test2 is calling");
    
}
//call
test2();
console.log(typeof test2); //function
console.log(test2.name);

console.log("-----------------");
let test3=():void=>{
    console.log("Arrow Function calling");
    
}
test3();
console.log(typeof test2); //function
console.log(test3.name);

console.log("-----------------------------------")

let add=(num1:number,num2:number)=>{console.log(`Addition is: ${num1+num2}`);
}
add(100,102)

console.log("-----------------------------------")

let sub=(num1:number,num2:number)=>{console.log(`subtraction is: ${num1-num2}`);
}
add(101,102)
sub(102,101)


//return type
let test4=():string=>{
    return "hello all"
}

let result=test4();
console.log(result);

//OR
console.log(test4);


//callback function
function calculation(a:number,b:number,callBack:Function): void //void is optional
{
    callBack(a,b)
}
//
calculation(100,200,add)

console.log("--------------------------");

function myData():Promise<string>
{
    return new Promise((resolve,reject))=>{

        let data =true;
        if (data === true)
        {
         setTimeout(() => {
            resolve
         }, timeout);
        }
    }
}


//title():Promise<string>


//modern technique async+wait

function testData()
{
    let res:string = await myData();
    console.log(res);
    
}
//call
testData()