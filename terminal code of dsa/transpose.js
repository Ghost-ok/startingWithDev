let arr=[[2,5,6],
         [8,6,2],
        [9,13,11]];

        let result=[]

 for(let j=0;j<arr[0].length;j++){
    result[j]=[];
    for(let i=0;i<arr.length;i++){
          result[j][i]=arr[i][j];
        
    }
 }console.log(result);