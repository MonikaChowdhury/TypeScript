/*

Array
====================
Array is Dynamic data structure in JS which store collection of data

syntax
===========
let arrayName=[val1,val2,val3......];

In Typescript
===========
let arrayName:datatype[]=[val1,val2,val3.....];

OR

let arrayName:Array<datatype>=[val1,val2,val3......];
*/

let id:number[]=[10,20,30,40,50,60];

console.log(id);
console.log(typeof id); //object

//single value
console.log(id[0]); //10
console.log(id[5]); //60
console.log(id[10]); //undefined

console.log("Total elements are: "+id.length);

console.log("-------------------")
let location:Array<string>=["Pune","Delhi","Mumbai"]

console.log(location);
console.log("Total locations: "+location.length);
console.log(location[2]); //delhi

console.log("---------------------")
//misled type array
let studentData:Array<any>=["Sarang","Pune",20,'M',789.878]
console.log(studentData);

//array should contain only string and number type of data
let data:Array<string|number>=["hello",1234,"welcome"]
console.log(data);

let obj:Array<object>=[
{id:123,name:"Amit"},
{id:223,name:"Anika"}]

console.log(obj);

console.log("--------------");
//All methods it supports:
id.push(70,80,90,100);
console.log(id);
console.log(id.length);

//delete last element
id.pop()
console.log(id);

//insert element in beginning
id.unshift(100)
console.log(id);

//remove element from beginning
id.shift()
console.log(id);

//includes()
if(id.includes(90))
{
    console.log("element found");
    
}else
{
        console.log("element not found");
        
}

//map(),reduce(),filter(), foreach()..... same as js

console.log("-------------Interview Question-----------------");

let arr = [1,2,3,0,1,5,2,0,6,2,9,0];
console.log(arr);

let result=[];

//non zero elements
for(let i=0;i<arr.length;i++)
{
    if(arr[i] !==0)
    {
        result.push(arr[i]);
    }
}
console.log(result);

//for zero
for(let i=0;i<arr.length;i++)
{
    if(arr[i]===0)
    {
        result.push(arr[i]);
    }
}
console.log(result);















