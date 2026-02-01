let arr=[[1,2,3],
         [4,5,6],[7,8,9]]

let result=Array.from({length :arr[0].length},()=>Array(arr.length));
for(let i= 0;i<arr.length;i++){
    for(let j=0;j<arr[i].length;j++){
        result[j][i]=arr[i][j];
    }
}
for(i=0;i<arr.length;i++){
    let n=result[0].length-1
    let j=0;
    while(n>j){
        let temp=result[i][j];
        result[i][j]=result[i][n]
        result[i][n]=temp;
        j++;
        n--;
    }
}
console.log(result);