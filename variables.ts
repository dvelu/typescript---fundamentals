Task 1 – String
let studentName: string = "Dhanavel";
console.log(studentName);


Task 2 – Number
let rollNumber: number = 101;
console.log(rollNumber);


Task 3 – Boolean
let isPassed: boolean = true;
console.log(isPassed);


Task 4 – Any
let userData: any = "Dhanavel";
console.log(userData);

userData = 100;
console.log(userData);

userData = true;
console.log(userData);



Task 5 – Unknown
let inputValue: unknown = "Hello TypeScript";
if (typeof inputValue === "string") {
    console.log("It is a string");
}


Task 6 – Null
let middleName: null = null;
console.log(middleName);


Task 7 – Undefined
let address: undefined = undefined;
console.log(address);


Task 8 – Enum
enum Department {
    HR,
    IT,
    Finance
}

let myDepartment: Department = Department.IT;
console.log(myDepartment);
console.log(Department[myDepartment]);


Task 9 – Union Type
let employeeCode: string | number;
employeeCode = 101;
console.log(employeeCode);

employeeCode = "EMP101";
console.log(employeeCode);


Task 10 – Type Alias
type Employee = {
    id: number;
    name: string;
    salary: number;
};

let emp1: Employee = {
    id: 101,
    name: "Dhanavel",
    salary: 50000
};

console.log(emp1);



Task 11 – Literal Type
let status: "Active" | "Inactive";
status = "Active";
console.log(status);



Task 12 – Optional Property
type Student = {
    id: number;
    name: string;
    phone?: number;
};
let student1: Student = {
    id: 101,
    name: "Dhanavel"
};
console.log(student1);




Task 13 – Readonly Property
type Product = {
    readonly id: number;
    name: string;
    price: number;
};

let product1: Product = {
    id: 101,
    name: "Laptop",
    price: 50000
};

console.log(product1);
                                                                                                                                                                                                                                                           

