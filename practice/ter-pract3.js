const prompt =require("prompt-sync")();
let n=Number(prompt("Enter the number :"));
for(let i=1;i<=n;i++){
    for(j=1;j<=n;j++){
        if(j>=i)process.stdout.write("* ");
        else process.stdout.write("  ");

    }
    console.log();
}

/*

* * * * * 
  * * * *
    * * *
      * *
        *
    */