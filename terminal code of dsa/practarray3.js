let arr=[0,1,0,1,0];
let j=(arr.length-1);//all 0 at one side and 1 at other
let k=0
let nw = new Array(arr.length);
for(i=0;i<arr.length;i++){
    if(arr[i]==1){

        nw[k]=arr[i];
        k++;
    }
    else {
        nw[j]=arr[i]
        j--;
    }

}
console.log(nw);

//array rotationn by one or n times  

let par=[25,36,45,5];
let ne =new Array(par.length);
let kp=2;
kp=kp%arr.length;//to reduce mechanisms
for(j=1;j<=kp;j++){

    let copy=par[0];
for(i=0;i<(par.length);i++){
    ne[i]=par[i+1];
} ne[par.length-1]=copy;
par = ne;
}
console.log(ne);



//method 2
ar=[45,36,25,90,2];
for(j=1;j<=1;j++){
    let copy =ar[0];
for(i=0;i<ar.length-1;i++){
    ar[i]=ar[i+1];
}ar[ar.length-1]=copy;
}
console.log(ar);


//method 3
let pp=2;
let jr=[51,61,21,31,43]
let temp=new Array(jr.length);
for(i=0;i<jr.length;i++){
    temp[i]=jr[(i+pp)%jr.length]
}
console.log(temp);