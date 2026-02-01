//linear search


const prompt=require("prompt-sync")();
let target=Number(prompt("enter the number "));

let arr=[2,5,6,7,9,11,15,34];
/*
for(i=0;i<=arr.length-1;i++){
    if(arr[i]==target){
       index=i;
       break;
       
    }
}if(index==-1)console.log("Element not found ")
    else console.log("element found "+ i +" index")
*/
//binary search 


let start=0;
let index2=-1;
let end =arr.length-1;
while(start<=end){
    let mid=Math.floor((start+end)/2);
    if(arr[mid]===target){
        index2=mid;
        break;
    }
    else if(arr[mid]>target)end=mid-1;
    else start=mid+1;
    
}console.log(index2);