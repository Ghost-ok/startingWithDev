var kata =function(name){
    console.log(name);

}
kata("kaya")
kata("rama");
kata("hello zindagi");


function greet(name){   
    return `hello ${name}`;  //regular function
}
console.log(greet("alice"));
greet();


const add =(a,b)=>a+b;  //arrow function 
console.log(add(5,6));

(function(){               //invoked fuction whic is called instantly after it was defined
    console.log("hello world");
})()

let str="js";
for(let char of str){
    console.log(char+char)
}