let k=2;


let arr=[1,5,6,7,8];
for(let j=0;j<=k;j++){
    let copy=arr[0];
    for(let i=0;i<=arr.length-1;i++){
        arr[i]=arr[i+1];

    }
    arr[arr.length-1]=copy;
}
console.log(arr);



let hello=[5,6,58,2];
let temp=Array[5]
console.log(temp)