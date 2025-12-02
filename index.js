let guessedNumberEl = document.getElementById("guessNumber");
let msgEl = document.getElementById("msg");
let enterBtn = document.getElementById("enterBtn");
let resetBtn = document.getElementById("resetBtn");


let randomNumber = parseInt(Math.random() * 100 + 1); //----------- generates random number between 1-100
let counter = 0;

console.log(randomNumber);

//------------------ Enter Button ------------------
function onEnter() {

    let userGuess = parseInt(guessedNumberEl.value);
    counter = counter + 1;

    if (counter <= 5) {
        if (userGuess > randomNumber) {
            msgEl.textContent = "🔺 Your guessed number is too high. Try again!";
            msgEl.style.color = "red";
        }
        else if (userGuess < randomNumber) {
            msgEl.textContent = "🔻 Your guessed number is too low. Try again!";
            msgEl.style.color = "red";
        }
        else {
            if (guessedNumberEl.value === "") {
                msgEl.textContent = "⚠️ Please provide valid input !!!";
                msgEl.style.color = "violet";
                return;
            }
            else {
                msgEl.textContent = "🎉 HURRAY! You guessed it right.";
                msgEl.style.color = "green";
                enterBtn.style.display = "none";
                resetBtn.style.display = "inline";
            }

        }
    }
    else {
        msgEl.textContent = "❌ GAME OVER. BETTER LUCK NEXT TIME !!!";
        msgEl.style.color = "red";
        enterBtn.style.display = "none";
        resetBtn.style.display = "inline";
    }

    guessedNumberEl.value = "";
}

//------------------ Reset Button ------------------
function onReset() {
    counter = 0;
    msgEl.textContent = "";
    randomNumber = parseInt(Math.random() * 100 + 1);
    console.log("New number:", randomNumber);
    enterBtn.style.display = "inline";
    resetBtn.style.display = "none";
}

