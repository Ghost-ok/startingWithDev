//Guess The Number 
let userinput;
let num=Math.floor(Math.random()*100)+1;

do{
    userinput=prompt("Guess the Number between 1 to 100 ");
    if(isNaN(userinput)||userinput<1||userinput>100){
        console.log("Enter The valid number");
        break;
    }
    if(userinput>num)console.log("To High Try Again");
    else if(userinput<num)console.log("To low try again");
    else console.log("congrat the number is "+num);
}
while(userinput!==num);
