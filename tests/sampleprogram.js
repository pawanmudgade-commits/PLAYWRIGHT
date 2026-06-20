
function add(a,b)
{
    return a-b;
}
let result=add(2,3);
console.log(result);

let sum=(a,b)=>a+b;
console.log(sum(10,20));

var name1="shivani";
var name1="pavan";
console.log(name1);

let city='Pune';
city='Mumbai';
console.log(city);

let greatful="Morning";//let work for block scope 
if(true)
{
    let greatful="Afternoon";
    console.log(greatful);
}
console.log(greatful);

let day = "tuesday";
console.log(day.length);
console.log("Substring:" + day.slice(0,7));
console.log("character access:" + day[2]);


let text="friday is a funday";
let splittext=text.split(" ");
console.log(splittext);

let num=100;
console.log(num.toString()+50);

let first = "shivani";
let last ="Biradar";
console.log(first+ " " +last);
