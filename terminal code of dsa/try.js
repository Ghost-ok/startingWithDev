let arr=[25,6,55,78,57]
let k=2;
let n=arr.length-1
let i=0;
let j=k-1;
while(j>i){
  let temp=arr[i];
  arr[i]=arr[j];
  arr[j]=temp;
  i++;
  j--;  
}
let l=k;
let m=n;
while(m>l){
    let temp=arr[l];
    arr[l]=arr[m];
    arr[m]=temp;
    l++;
    m--;
}
while(m>i){
    let temp=arr[i];
    arr[i]=arr[m];
    arr[m]=temp;
    i++;
    m--;
}
console.log(arr)
