//print the factor of the given number
let n=25; 
for(i=1;i<=n;i++){
      if(n%i==0)console.log(i);
     }

//check wheater the given number is prime or not
let num=37;
let isprime=IsPrimefun(n);
if(isprime)console.log("Prime Number");
  else console.log("Not a  prime Number");
function IsPrimefun(n){
for(i=3;i<=num/2;i++){
    if(num<=1)return false;
    if(num==2) return true;
    if(num%i==0) return false; 
} return true
}

//print the sum off Odd And Even NUmber between the range
  let start=5,end=10;
  let sumodd=0,sumeven=0;
for(let i=start;i<=end;i++){
    if(i%2==0) sumeven=i+sumeven
    else sumodd=sumodd+i; 
} console.log(sumeven);
console.log(sumodd)


//pattern printing using neested loop on terminal by nodejs 
const prompt= require("prompt-sync");
let p=prompt("Enter the Number");
for(let i=1;i<=n;i++){
  for(let j=1;j<=i;j++){
    process.stdout.write("* ");
  }
}
       
        
