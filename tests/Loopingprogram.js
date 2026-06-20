//while loop
const flag1=true;
while(flag1)
{
    console.log("this condition is true for while loop");
    break;
}


//to print 1 to 5 using while loop
console.log("*************while loop******************");

let i=1;
while(i<6)
{
    console.log(i);
    i++;
}

//do while loop
console.log("************do while loop*******************");
let i1=1;
do
{
    console.log(i1);
    i1++;
}while(i1<5);


// //for loop
console.log("**********for loop*********************");
for(let a=10;a<15;a++)
{
    console.log(a);
}

//program of divisible by 2
console.log("**********divisible by 2*********************");

for(let c=0;c<=10;c++)
{
    if(c%2==0)
    {
    console.log(c);
    }
}

//program of divisible by 2 and 5 
console.log("**********divisible by 2 and 5 *********************");

for(let d=0;d<=100;d++)
{
    if(d%2==0 && d%5==0)
    {
    console.log(d);
    }
}

//program of divisible by 2 and 5 
console.log("**********comparing with n*********************");

let n=0;
for(let d=1;d<=100;d++)
{
    if(d%2==0 && d%5==0){
        n++;
     console.log(d);
    if(n==5)
    {
        break;
    }
    }
}

