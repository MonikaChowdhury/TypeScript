/*
Tuple type
====================
A tuple is a fixed-length array where each position has a specific type.
think of it as a static, structured array.

In tuple type array, number of elements, type and order of elements are known and defined in advance

Note:  not really used in playwright but need to know for interview
*/

let studentData:[string,number,string,boolean]=["jay",13,"Pune",true]
console.log(studentData); //[ 'jay', 13, 'Pune', true ]

console.log(studentData[0]);

//tuple type complie time error
console.log(studentData[8]); //Tuple type '[string, number, string, boolean]' of length '4' has no element at index '8'.

//Methods are applicable because of js behavior
studentData.push(100);
console.log(studentData);

//ts===>js====>js
