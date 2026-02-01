var say="hello world";
let num=5;

let str ="hello world".slice(0,5);
console.log(str);   //slice  (it can be done same like split)

let name="john";
console.log(`hello, ${name}!`); //embedding

let words ="Hello World";
console.log(words.split(" "));     //split

let text="Hello";
console.log(text.replace("H","j"));

console.log("Javascript".includes("Java")) //it check wheather thing is present or not it is case sensitive


var x= 10;
if(x>5){
    console.log("big number")
}// if statement

let numb=4;
if(num>5)
{
    console.log("Graeter than 5");

}else{
    console.log("Less than or equal to 5");
}//if else statement

let score=85;
if(score>=90){
    console.log("A Grade");
}else if(score>=80){
    console.log("B Grade");

}else{
    console.log("Below B grade");
}//else if ladder

//ternary operator(shorter way to if-else statement)
let age=18;
let status=age>=18 ? "adult":"minor";
console.log(status);

let day="Friday";
switch(day){
    case "Monday":
        console.log("Start of the week ");
        break;
        case "Friday":
            console.log("Weekend is coming!");
            break;
            default:
                console.log("Normal day")
}//switch statement


//for loop
for(let i=0;i<5;i++)
{   
   console.log(i)
}

//while loop
let y=0;
while(y<6)
{
    console.log(y)
    y++
}

//do-while loop
let z=0;
do{
    console.log(z);
    z++;

}while(z<3);


let car=("Hello world!");

console.log(car.slice(0,5));
console.log(car.split(" "));
console.log(car.includes("Hello"));
console.log(`Hello,${name}!`)
console.log(car.replace("H","j"));

let ummar =18;
let kajat = ummar>= 18 ? "Adult":"Minor";
console.log(kajat);

function greet(name){
    console.log(name)
    }
    greet("hello");
    greet('world');
    greet("hii wo");

function hello(a,b,c){
    console.log(a,b,c);
}  

hello(5,6,5);


var degf=function(){
    console.log("hello----world")

}
degf();


const lambo= function(){    
    console.log("hello");
    };
lambo(); 

lamb=function(){
    console.log("hii");  
};
lamb();


//what will be the out put
function outer(){
    let count=0;
    return function inner (){
        count++;
        console.log(count);
    };
    
}
const counter= outer();
counter();
counter();
