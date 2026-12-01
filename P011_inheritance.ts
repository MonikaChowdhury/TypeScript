/*
NEED TO COPY NOTES

Types
==========
1. single level 

*/

export class Vehicle{

    breakFeature()
    {

        console.log("Vehicle.......breakFeature()");
        
    }
}

//multi level inheritence
export class Car extends Vehicle
{
    start()
    {
        console.log("Car can.............start()");
        
    }
       refuel()
    {
        console.log("Car can.............refuel()");
        
    }
       stop()
    {
        console.log("Car can.............stop()");
        
    }
}