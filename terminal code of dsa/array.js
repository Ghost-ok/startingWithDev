let prompt=require("prompt-sync")()
let size=Number(prompt("Enter the Size of array "));
let arr= new Array(size);
for(i=0;i<arr.length;i++){
    arr[i]=prompt("Enetr the number");
}
console.log(arr);