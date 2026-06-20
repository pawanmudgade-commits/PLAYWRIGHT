//program of array 
console.log("**********array*********************");
let arr= [10,20,30,40];
arr[3]=14;
console.log(arr[2]);
console.log(arr.length);
console.log(arr.push(100,200));//push use to add at the end
console.log(arr);
console.log(arr.pop(1));//pop is used to delete last element
console.log(arr);

//splice(index,count) to delete the element index wise
console.log(arr.splice(2,1));
//add element at the start
console.log(arr.unshift(3));
console.log(arr);

// let arrnum= new Array(10,20,30,40);
// console.log(arrnum[2]);

console.log("**********sum of array*********************");
//addition of array
let marks=[10,20,30,40,50,60];
console.log(marks.includes(200));
// let sum=0;

// for(let i=0;i<marks.length;i++)
// {
//     sum=sum+marks[i];
// }
// console.log(sum);

//or
let total=marks.reduce((sum,marks)=>sum+marks,0);
console.log(total);


//modules using filters
console.log("**********array filter*********************");
// let scores = [10,50,70,30,40,20];
// let evenscore=scores.filter(score => score % 2 == 0);
// console.log(evenscore);

let scrores = [12, 13, 14, 16,40,60];
let evenscores = scrores.filter(score => score % 2 == 0);
console.log(evenscores);


//multiply the array
let mulscores=scrores.map(score => score*3);
console.log(mulscores);

//total array
let totalarray=scrores.filter(score => score % 2 == 0).map(score => score*3).reduce((sum,value)=>sum+value,0);
console.log(totalarray);

//sorting array in string
console.log("**********sorting array filter*********************");
let fruits=["banana","papaya" , "apple"];
console.log(fruits.sort());

//sorting array in number
let scores = [10,50,70,30,40,20];
// let evenscore=scores.filter(score => score % 2 == 0);
console.log(scores.sort());

scores.sort((a,b)=>b-a).reverse();
console.log(scores);








