class ProductData
{
//data

readonly pid:number;
pname:string;

static productOrgName="Apple";


//constructor
constructor(pid:number,pname:string) //these variables are local to constructor and can be named anything. this keyword will make the variables global
{
 this.pid =pid;
 this.pname=pname
}
//methods
getData()
{
    console.log(`Product Id is: ${this.pid}`);
    console.log(`Product name is: ${this.pname}`);
    console.log(`Product Org Name: ${ProductData.productOrgName}`);
    

}

}

//object
let p1:ProductData=new ProductData(101,"MacBook");
p1.getData(); //101
//p1.pid=201;// can not reassign property since it is read only

const p2:ProductData=new ProductData(222,"MacBook Pro");
p2.getData(); 

