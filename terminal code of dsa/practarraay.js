//sum of array 

let arr =[10,20,50,60,5];
let sum = 0;
for(i=0;i<arr.length;i++){
    sum=arr[i]+sum;
}console.log("sum of array:"+sum);

//reverse the arraay
let j=(arr.length-1);
let nw=new Array(arr.length);
for(i=0;i<arr.length;i++){
    nw[i]=arr[j];
    j--;
}
console.log(nw);


let k=[56,25,"apple","lemon"];
k.push(101);//insert  the element at last 
console.log(k);
k.pop();//delete the element from the last in array
console.log(k);
k.shift();//delete from starting 
console.log(k);
k.unshift(26);//insert the elemeent at the first 
console.log(k);
console.log(k.length);



//allways dynammic array in js

let pp =arr.indexOf(20);
console.log(pp);
