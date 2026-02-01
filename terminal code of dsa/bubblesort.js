//we are learning a sorting 



//  1.bubble sort 


let arr=[5,22,7,1,3,9,8,6,2,3]
let n=arr.length
for(i=0;i<=n-1;i++){
    for(j=0;j<=n-i-1;j++){
        if(arr[j]>arr[j+1]){
          let temp=arr[j+1];
          arr[j+1]=arr[j];
          arr[j]=temp;     
        }
    }
}
console.log(arr);


