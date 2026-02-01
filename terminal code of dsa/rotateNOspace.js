let arr=[[1,2,3],
         [4,5,6],
         [7,8,9]]


for(let i= 0;i<arr.length;i++){
    for(let j=i;j<arr[i].length;j++){
        let temp=arr[j][i];
        arr[j][i]=arr[i][j];
        arr[i][j]=temp;
    }
}
for(i=0;i<arr.length;i++){
    let n=arr[0].length-1
    let j=0;
    while(n>j){
        let temp=arr[i][j];
        arr[i][j]=arr[i][n]
        arr[i][n]=temp;
        j++;
        n--;
    }
}
console.log(arr);