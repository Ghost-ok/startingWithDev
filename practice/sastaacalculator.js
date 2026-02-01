//Sasta calculator 
let Userinput;
do{
let NUm1=Number(prompt("Enter the first number"));
let NUm2=Number(prompt("Enter the second number"));
let operator=prompt("Enter the operator +,-,*,/");

    switch(operator){
        case '+':
            console.log("Result:"+(NUm1+NUm2));
            break;
        case '-':
            console.log("Result:"+(NUm1-NUm2));
            break;
        case '*':
            console.log("Result:"+(NUm1*NUm2));
            break; 
        case '/':
            if(NUm2!=0)console.log("Result:"+(NUm1/NUm2));
            else console.log("Enter the valid number");
            break; 
        default:
             console.log("Enter the valid operator");      
    }
    Userinput=prompt("Do you want to continue yes/no").toLowerCase();
}
while(Userinput =='yes');