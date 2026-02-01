/*let arr=[54,2,5,25,65];
let max=arr[0];
for(i=1;i<arr.length;i++){
    if(max<arr[i]){
        max=arr[i];
    }

}
console.log(max);*/


/*let arr=[1,2,3,4,5,6];
let left=0, right=arr.length-1;

while(left<right){
    let temp=arr[left];
    arr[left]=arr[right];
        arr[right]=temp;
        left++;
        right--;

    
}
console.log(arr);
*/

let arr=[1,2,3,4,5];
let n=arr.length;
for(let i=0;i<n-1;i++){
    arr[i]=arr[i + 1];
}
arr.lenght=n-1;
console.log(arr);