const prompt=require("prompt-sync")();
let n=Number(prompt("enter the number"));

/*for(let i=1;i<=n;i++){
    for(let j=0;j<=n;j++){
        if( i==j|| j>=i )process.stdout.write("* ");
        else process.stdout.write("");
    }
    console.log();
}
*/


for(let i=n;i>=1;i--){
    for(let j=1;j<=i;j++){
        process.stdout.write("* ");
        
    }
    console.log();
}