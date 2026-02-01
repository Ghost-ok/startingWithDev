let arr=[[1,5,7],
         [5,9,3],
         [8,9,7]

                 ]
 let leftsum=0;
 let rigthsum=0;  
 let a=Math.floor(arr.length/2   )         
 for(let i=0;i<arr.length;i++){
    for(j=0;j<arr[i].length;j++){
      if(i==j) leftsum+=arr[i][j];
      if(i+j==arr.length-1) rigthsum+=arr[i][j]  
    }
 }
let b=arr[a][a];
 console.log(leftsum+rigthsum-b)

 