let text="friday is a funday";
let splittext=text.split(" ");
console.log(text.indexOf('is'));
// console.log(text.split(" "));
console.log(splittext.indexOf("funday"));

let text1= "Day Day Fun Day";
let count=0;
let index=text1.indexOf("Day");

while(index !== -1)
{
    count++;
    index=text1.indexOf("Day", index+1);
}
console.log("count: " +count);

//***********************************************************

let person={
    firstname:"shivani",
    lastname:"biradar"
}
//Dot notation
console.log(person.firstname);
//Array notation or lastname update
person.lastname="Mudgade";
console.log(person["lastname"]);
//New property added
person.gender="female";
console.log(person);
//deleting property
delete person.gender;
//checking property exist
console.log("gender" in person);
for(let key in person)
{
    console.log(person[key]);
}

//*********** */

let Employess={
    firstname:"shiv",
    lastname:"bedre",
    gender:'female',

    fullname:function() {
        return this.firstname+" "+this.lastname+" "+this.gender;
        
    }
}
console.log(Employess.fullname());

//**************

class customer {
    age=28;
    get location(){
        return "India";
    }
}
let Customer=new customer();
console.log(Customer.age+" "+Customer.location);