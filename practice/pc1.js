console.log("HEllo world"); //greeting
 
console.log({Name:"hello",age:"36"})//set
//alert("Stop it");
console.warn("its an emergency");
//console.log(confirm('Are you sure :?'));
console.error("there is a mistake ");


//addition of two number or arthimetic operation 
let a=5;
let b=6;
b--
let jr=b--
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(b/a);
console.log(b%a);
console.log(a+=5);
console.log(a-=2);
console.log(b++);
console.log(b++);



console.log(Math.floor(Math.random()*10000));///generate a otp

console.log(5);//integer
console.log("65 hello ");//string

//written in string but showing number 
let c= Number("4552")
console.log(c);

/*  taking user input in string 
let d=prompt("Enter the any thing  ");
console.log(d);

taking input in the integer 
let e =Number(prompt("enter the number "));
console.log(e);
*/

let sym= Symbol("hello");
console.log(sym);   //highlighted

//swap two number 
let m=6;   //method 1
let r= 8;
let cr=m;
m=r;
r=cr;
console.log(m,r)

console.log([m,r]=[r,m]);//method 2;

//method 3 to swap
m=m+r;
r=m-r;
m=m-r
console.log(m,r);



//some mathematics round off 
console.log(Math.round(5.6));
console.log(Math.ceil(5.2));
console.log(Math.floor(5.26));
console.log(Math.trunc(4.9));
console.log(Math.pow(2,3));
console.log(Math.sqrt(5));
console.log(Math.cbrt(3));
console.log(Math.max(5,68,8));
console.log(Math.min(5,6,8));
console.log(5.6656.toFixed(2));


//mAths problem 
//1.Calculate the compound interest 
function compoundinterest(p,r,t){
    let amount=p*Math.pow(1+r/100,t);
    return amount.toFixed(2);
}
console.log(compoundinterest(1000,8,2));

//2. Calculate the area of triangle using herons formula A=S(s-a)(s-b)(s-c)  where s=a+b+c)/3
let s1=5;
let s2=6;
let s3=7;

let Sm=(s1+s2+s3)/2;
let Area =Sm*(Sm-s1)*(Sm-s2)*(Sm-s3);
console.log(Area)

//3.Generate otp
console.log(Math.floor(Math.random()*9000+1000));

//4.Calculate the circumference of circle ;
let radius=6;
let circum=2*Math.PI*radius;
console.log(circum.toFixed(2));

//Accept two numbers and print the greatest between them

let num1=85;
let num2=66;
if(num1>=num2)console.log(num1);
else console.log(num2);

//Accept an integer and check whether it is an even number or odd.
let num3=175;
if(num3%2==0)console.log("Even "+num3);
else console.log("Odd "+num3);

//Accept three numbers and print the greatest among them, using above num1,2,3
if(num1>=num2&&num1>=num3&&num1>=num3)console.log("Greatest No = "+Number(num1));
else if (num2>=num3) {
   console.log("Greatest No = "+Number(num2)); 
} else {
    console.log("Greatest No = "+Number(num3));
}

//Accept a year and check if it a leap year or not 
let year =1900;
if(year%4==0&&year%100!=0)console.log(year+" Is leap year");
    else if (year%400==0)console.log(year+" Is leap year");
      else console.log(year+" Is leap year");

//## FOR lOOP
let n1=5;
for(i=1;i<=10;i++){
    c=n1*i
    console.log(n1+"*i= "+c);
} 

//sum of n number 
let n2=6;
let cc=0
for(i=1;i<=n2;i++){
   cc=cc+i; 
    
} console.log(cc);
 //fact
let fact=1
for(i=n2;i>=1;i--){
    fact=fact*i
    
} console.log(fact);

//Print the sum of all even & odd numbers in a range seperately.
let odd=0;
let even=0;
for(i=1;i<=n1;i++){
    if(i%2==0){
        even=even+i;
    }
    else odd=odd+i;
    
} console.log(even,odd);

//Print all the factor of the numbers
for(i=1;i<=5;i++){
    if(5%i==0)console.log(i)
}

//Check if the number is Prime or not;
function prime(number){
    if(number<2)return false;
    for(i=2;i<=Math.sqrt(number);i++){
        if(number%i===0)return false;}
        return true;
}
let number =5;
if(prime(number))console.log(number+" is a prime number");
else console.log(number+" is not a prime number");

//Sum of the digit
function sumdigit(n23){
    let sum=0;
    while(n23>0){
         
         let rem=n23%10;
         n23=Math.floor(n23/10);
         sum=sum+rem;


         
    }
    return sum;
}
console.log(sumdigit(175));


//reverse the number 
function reverse(n){
    let sum=0;
    while(n>0){
        rem=n%10;
        sum=sum*10+rem;
        n=Math.floor(n/10);

    }
    return sum;
}
console.log(reverse(125));

//strong number (kiski bhi number ke har digit ke factorial ka sum equal hona chaiye uss number ke )
function StrongNumber(n){
    let sum=0;
    let t=n;
    while(n>0){
        let rem=n%10;
        let fact=1;
        for(i=rem;i>=1;i--){
            fact=fact*i;
        }
        sum=sum+fact;
        n=Math.floor(n/10);
        
        

    }
   if(t==sum)return true ;
   return false
    
}
console.log(StrongNumber(125));


//automorphic Number (kissi bhi number ka square ke last digit me wo number ana chaiye eg 5^2=25)
function automorphic(n){
    let sqr=Math.pow(n,2);
    let i=0;
    let t=n;
    while(n>0){
      let rem=n%10;
      i++;
      n=Math.floor(n/10);  
    }
    let rem=(sqr%Math.pow(10,i));

    if(t==rem)return true;
    return false;
    
}
console.log(automorphic(76));


//do-While ; Repeat Hello
let ij=1;
do{
    console.log("Hello world");
    ij++;
}while(ij<=5);


