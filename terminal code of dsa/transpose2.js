let arr=[[2,6,5],
         [8,7,9]];
let result=Array.from({length :arr[0].length},()=>Array(arr.length));
for(let i= 0;i<arr.length;i++){
    for(let j=0;j<arr[i].length;j++){
        result[j][i]=arr[i][j];
    }
}
console.log(result);