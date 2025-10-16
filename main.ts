function guessFoodWaster() {
    alert("Hi! I'm MicroByte Let's find out if you are a food waster!");

    // Ask questions
    let foodLeft = prompt("Do you often leave food on your plate? (yes/no)");
    let throwOften = prompt("Do you throw away leftover food often? (yes/no)");
    let compost = prompt("Do you compost your food waste? (yes/no)");

    let score = 0;

    // Calculate score
    if (foodLeft.toLowerCase() === "yes") score += 1;
    if (throwOften.toLowerCase() === "yes") score += 1;
    if (compost.toLowerCase() === "no") score += 1;

    // Make a guess
    if (score >= 2) {
        alert("You might be a FOOD WASTER! Try saving leftovers.");
    } else {
        alert("You are NOT a food waster! Great job!");
    }
}

// Run the program
guessFoodWaster();


