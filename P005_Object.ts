//object literal + class level

//object literal: (key:value): it is not necassary unless strict structure is needed 


let user:{id:number,fname:string,profile:string,address:string,projectStatus:boolean}={
id:101,
fname:"Jay",
profile:"QA",
address:"Pune",
projectStatus:true
}

console.log(user);

//get the property
console.log(user.projectStatus); //true

//modify property
user.id=201;
console.log(user);

//add new property
//user.phone=123222 //Property 'phone' does not exist on type '{ id: number; fname: string; profile: string; address: string; projectStatus: boolean; }

//delete
//The operand of a 'delete' operator must be optional
//delete user.address;

console.log("------------------------");
/*
type alise
==============================
-user the 'type' keyword to create custom type
-By using same structure/template, we can create multiple objects
-first we have to design prototype(structure) and based on structure, create multiple objects
*/

//prototype
type studentData = {sid:number,sname:string}
//let s1:{sid:number,sname:string}={
 //   sid:111,
  //  sname:"kiren"
//}

//console.log(s1);

//... spread operator will only copy object
//let s2={...s1}
//console.log(s2);

let s1:studentData={
    sid:222,
    sname:"Swati"
}
console.log(s1);

let s2:studentData={
    sid:223,
    sname:"Neha"
}
console.log(s2);

let s3:studentData={
    sid:224,
    sname:"John"
}
console.log(s3);

console.log("-----------------------");
/* 
readonly Keyword
========================
readonly prevents properties being reassign once it is initialized

*/
let employee:{readonly eid:number, ename:string, readonly esalary:number}={
    eid:101,
    ename:'sameer',
    esalary:87888
}

console.log(employee);

//modify
//employee.eid=102 //Cannot assign to 'eid' because it is a read-only property.
