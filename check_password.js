let password = 1234;
let userInput;

do {
    userInput = 1234; // change this to test user input
    if (userInput === password) {
        console.log("correct");
    } else {
        console.log("wrong");
    }
} while (userInput !== password);
 