let prompt= require("prompt-sync")()
let n = Number(prompt("Enter A number"));
let copy=n;
let sum=0;

while(n>0){
    let digit=n%10;
    let fact=1;
    
    for(i=1;i<=digit;i++){
        fact=fact*i;
    }
    sum=fact+sum;
    n=Math.floor(n/10);
    
}
if(sum==copy)console.log("strong number")
    else console.log("NOt a strong number")
