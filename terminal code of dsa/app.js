 //printing X pattern

  const prompt = require("prompt-sync")();
  let n= Number(prompt("Enter the number"));
  for(i=1;i<=n;i++){
  for(j=1;j<=2*n-1;j++){
    if(i==j || i+j===n+1)process.stdout.write("* ");
      else process.stdout.write(" ")
  }
  console.log();

}



