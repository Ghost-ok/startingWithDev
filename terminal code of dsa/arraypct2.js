const prompt=require("prompt-sync")();
let sum=0
let size=Number(prompt("Enter the size of array "));
let arr = new Array(size);
for(i=0;i<arr.length;i++){
    arr[i]=Number(prompt("Enter the number:"));
    sum=arr[i]+sum;
}
console.log(arr,sum);


let max=arr[0];
let secondmmax=arr[1];
for(i=0;i<arr.length;i++){
    if(max<arr[i]){
        
        secondmmax=max
        max=arr[i];

        r=i;
        }
    
     
}

console.log("Max number from the array:"+max);
console.log("Second max :" +secondmmax);
console.log(i);