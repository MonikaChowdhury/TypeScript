/*

NEED TO COPY NOTES
*/

class Parent
{

    color()
    {
        console.log("Yellow");
        
    }
}

class Child extends Parent
{
    override color()
    {
        console.log("RED");
        
    }
}

//object
//parent ref and parent object

let p1:Parent=new Parent();
p1.color(); //Yellow

//child class ref and child class object
let p2:Child=new Child()
p2.color(); //RED

//Parent class ref and child class object
let c2:Parent=new Child();
c2.color() //(method) Parent.color(): void but the color() is coming from child. Will print RED