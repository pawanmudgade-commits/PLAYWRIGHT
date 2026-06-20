// class person{
//     constructor(firstname,lastname){
//         this.firstname=firstname;
//         this.lastname=lastname;
//     }
//     fullname(){
//         return this.firstname+" "+this.lastname;
//     }
// }

// let parson=new person("shivani","mudgade");
// console.log(parson.fullname());

class person{
    constructor(firstname,lastname){
        this.firstname=firstname;
        this.lastname=lastname;
    }
    fullname(){
        return this.firstname+" "+this.lastname;
    }
}

class pet extends person{
    get location(){
        return "India";
    }
}

let Pet=new pet("shivani","mudgade");
console.log(Pet.fullname());
console.log(Pet.location);


