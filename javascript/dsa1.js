let i=11;
i=i++ + ++i;//here in first case i++ post increment(it will print thr intial value and then make increment ) {+} ++i pre increment(directly print the increment) 
console.log(i);// 11 + 13
i=i-- - --i;
console.log(i);//11 - 9
console.log(10=="10"); //just check the value not the data type 
console.log(10==="10");//it check the value as well the data type to
console.log(10!=10);//not equal too
console.log(15>14 && 11<16);//and operter(it wil only true when both the con is true)
console.log(15>14 || 11<16 || 15>20); //or operater
let j =20;
j++
console.log(j);

let a =11,b=22,c;
c=a+b+a++ +b++ + ++a + ++b;//11+22+11+22+13+24=103
console.log("a="+a);
console.log("b="+b);
console.log("c="+c);

let rt=5000.251113;
console.log((rt).toFixed(2))// it provide the required number after point


let l=0;
l=l++ - --l + ++l - l--;//0-0 +1 -1
console.log(l);

let y=Math.trunc(4.9);//round off to the smaller then the actual value. 
let s=Math.random();//create an random variable between 0 to 1 but not equal.
let u=Math.ceil(5.35);//make largest round off compare to actual value 
let o=Math.floor(5.72);//make smallest round off


//Q.Check wheater the given year is leap year  or not 
let year= 1700;
let isleapyear=false;//we add prompt to take user input
if(year%4==0){
   if(year%100!=0){
    isleapyear=true
     }
    else if(year%400==0){
        isleapyear=true;
    }
    else{
        isleapyear=false;
    }

}else{
    isleapyear=false;
}
let bg=isleapyear?"yes,it is a leap year":"no,it is not";
console.log(bg);

//Lets genrate the otp 
let rk=Math.random();
let jk=rk*100000;
console.log(jk.toFixed(0));

//ternary operator 
let x=10;
let lk=20;
x>lk?"yes":"no"


//let make shop discount system
let ShoppingAmt=5000;
let discount=0;
if(ShoppingAmt<=4000)discount=0;
else if(ShoppingAmt>4000 & ShoppingAmt<=6000)discount=10;
else if(ShoppingAmt>6000 & ShoppingAmt<=8000)discount=15;
else if(ShoppingAmt>8000)discount=20;
else{
    console.log("Invalid input");
}
console.log(ShoppingAmt-ShoppingAmt*(discount/100));



//Find sum of the digits;
n=181;
sum=0;
while(n>0){
rem=n%10;
sum=sum+rem;
n=Math.floor(n/10);
}
console.log(sum);


//reverse the given digits by using function
var right=function(n){
    // Write your logic here
    let sm=0;
    while(n>0){
        rem=n%10;
        sm=sm*10+rem;
        n=Math.floor(n/10);
    }console.log(sm);
}
right(365)


/*Check wheater the given number is the Automorphic(The square of any number have same last digits as the number which is use )
    eg:-(5)^2=25 the last digit of sqaure is 5 
    similarly 76^2=5776*/
let po=76;
let count=0;
let copy=po;
let sq=po*po;
while(po>0){
    count++;
    po=Math.floor(po/10);
}
if(sq%Math.pow(10, count)==copy) console.log("Automorphic");
else console.log("not");




let r=1;
while(true){
    console.log(r);
    r++
    if(r>3) break;
}
