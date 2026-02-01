
//Guess the number game
let userInput;
let num = Math.floor(Math.random() * 100) + 1;

do {
    userInput =prompt("Guess the number between 1 and 100:");
    
    if (isNaN(userInput) || userInput < 1 || userInput > 100) {
        console.log("❌ Please enter a valid number between 1 and 100.");
        break;
    }
        if (userInput > num) {
            console.log("📈 Too High! Try again.");
        } else if (userInput < num) {
            console.log("📉 Too Low! Try again.");
        } else {
            console.log("🎉 Congrats! The number was " + num);
    
    }
} while (userInput !== num);
