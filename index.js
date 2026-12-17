var gamePattern = [];
var gameColors = ["red", "green", "yellow", "blue"];
var userPattern = [];
var level = 0;
var gameStarted = false;

// Start game when any key is pressed
document.addEventListener("keydown", function () {
    if (gameStarted === false) {
        patternDistribution();
        gameStarted = true;
    }
});

// Detect button clicks
var buttons = document.querySelectorAll(".btn");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        var userColorClicked = this.id;

        userPattern.push(userColorClicked);
        makeSound(userColorClicked);
        makeAnimation(userColorClicked);

        levelCheck(userPattern.length - 1);
    });
});


// Generate random color pattern
function patternDistribution() {

    userPattern = [];
    level++;

    document.getElementById("level-title").textContent = "Level " + level;

    var randomNumber = Math.floor(Math.random() * 4);
    var randomColor = gameColors[randomNumber];

    gamePattern.push(randomColor);

    var selectedButton = document.getElementById(randomColor);

    selectedButton.style.visibility = "visible";

    setTimeout(function () {
        selectedButton.style.visibility = "hidden";

        setTimeout(function () {
            selectedButton.style.visibility = "visible";
        }, 100);

    }, 100);

    makeSound(randomColor);
}


// Check user's answer
function levelCheck(currentLevel) {

    if (userPattern[currentLevel] === gamePattern[currentLevel]) {

        if (userPattern.length === gamePattern.length) {

            setTimeout(function () {
                patternDistribution();
            }, 1000);

        }

    } else {

        document.getElementById("level-title").textContent =
            "Game over, press any key to restart";

        document.body.classList.add("game-over");

        setTimeout(function () {
            var wrongSound = new Audio("./sounds/wrong.mp3");
            wrongSound.play();
        }, 300);

        setTimeout(function () {
            document.body.classList.remove("game-over");
        }, 1000);

        startOver();
    }
}


// Play sound
function makeSound(colorGenerated) {

    var soundOfColor = new Audio("./sounds/" + colorGenerated + ".mp3");

    soundOfColor.play();
}


// Button animation
function makeAnimation(buttonSelected) {

    var selectedButton = document.getElementById(buttonSelected);

    selectedButton.classList.add("pressed");

    setTimeout(function () {
        selectedButton.classList.remove("pressed");
    }, 100);
}


// Reset game
function startOver() {

    userPattern = [];
    gamePattern = [];
    level = 0;
    gameStarted = false;

}
