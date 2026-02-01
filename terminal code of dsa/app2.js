//pattern printing triangle
const prompt = require("prompt-sync")();
  let n= Number(prompt("Enter the number"));

for(i=1;i<=n;i++){
  for(j=1;j<=n-i;j++){
    process.stdout.write("  ");// a spaace make huge difference 
  }
  for(j=1;j<=i;j++){
    process.stdout.write("* ");
  }
  console.log();
}