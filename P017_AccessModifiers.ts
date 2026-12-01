/*
Access Modifiers 
====================
- to provide access permisions to variable,methods and class we have modifiers

In TS 3 modifiers support
===========================
1. public
2. private
3. protected

Note:
By default everything is public only
Access Modifier                  same class            sub/child class              Outside the class
1. public                         yes                   yes                          yes
2. private                        yes                   No                           No
3. protected                      yes                   yes through encapsulation    NO

Private data or protected data we can access only through public methods (Encapsulation)
*/

class Tester
{
    public tid:number=2020;
    private salary:number=90000
    protected accountNumber:number=88999

    public testing()
    {
        console.log("Testing......is public method");
        
    }

        private coding()
    {
        console.log("coding......Tester writes automation script....");
        
    }

        protected monitor()
    {
        console.log("Monitor......this is protected method");
        
    }
    //bydefault this is public
    getData()
    {
        //same class
        console.log(this.tid+" : "+this.salary+"  :  "+this.accountNumber);
        
    }

    //public method to access private + protected data
    getCoding()
    {
        this.coding();
    }
    
    getMonitor()
    {
        this.monitor();
    
    }
}

//outside the class
//object
let t1:Tester=new Tester();
t1.testing();
console.log("Tester id: ",t1.tid);

t1.getData() //same class 
t1.getCoding();
t1.getMonitor();

console.log("--------------sub/child class---------------");

class Employee extends Tester //tester is parent and employee is child
{
    getInfo()
    {
        console.log("this is employee information");
        
    }

    //protected data can be called by child class only but using public method

    getProtectedData()
    {
        console.log("Protected data is calling from child class object");
        
        //object of child
        let e2:Employee=new Employee();
        
        e2.getCoding();
        e2.getProtectedData();
        console.log("Account number",e2.accountNumber);
        
        

    }

}

//outside object

let e1:Employee=new Employee();

//All public data can be accessed outside class
e1.getInfo();
e1.getCoding();
e1.getMonitor()

//protected data public method call

