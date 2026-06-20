console.log("Welcome to Javascript");

// //int a=4; single line comment
// /*
// multi line comment
// */


let a=5;
console.log(a);
console.log(typeof a);

let name1="shivani";
console.log(name1);
console.log(typeof name1);

let req=true;
console.log(req);
console.log(typeof req);

let x=null;
console.log(x);
console.log(typeof x);

let y;
console.log(y);
console.log(typeof y);

let K=4;
let l=10;
let c=K+l;
console.log(c);

let reuired=true;
console.log(!reuired);

// //redeclare and reassign
let c1=10;
//let c1=90; //it will give error as we cannot redeclare a variable with let keyword

var a1=50;
var a1=10; //we can redeclare and reassign a variable with var keyword

let p=10;
p=50;       //reassign
console.log(p);//reassignment will not give error as we cannot redeclare but we can reassign a variable with let keyword 


const d=90;
// d=80;
console.log(d);//reassignment will give error as we cannot reassign and redeclare a variable with const keyword 

let mark=30;
mark=40;
console.log(mark);

//if else condition
const flag=true;
if(flag){
    console.log("this condition is true");
}
else{
    console.log("this condition is false");
}

const flag1=true;
console.log(flag1);
console.log(!flag1);


