let prompt=require("prompt-sync")()
let size =Number(prompt("Enter the size of array"));
let arr= new Array(size);
for(let i=0;i<arr.length;i++){
    arr[i]=new Array(4);

}
for(i=0;i<arr.length;i++){
    for(j=0;j<arr[i].length;j++){
        arr[i][j]=Number(prompt("Enter the entry"));
    }
}
console.log(arr) 