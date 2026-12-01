export class EmployeeData{

//data
empId:number;
ename:string;
private esalary:number=50000;

constructor(id:number,name:string){

    this.empId = id;
    this.ename=name
}

show()
{
    console.log(this.empId);
    console.log(this.ename);
    console.log(this.esalary);
           
}

//getter
getEsalary():number
{
    return this.esalary;
}

//setter
SetESalary():
{}
}