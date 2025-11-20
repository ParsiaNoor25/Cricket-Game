var score = 0;
var computerScore = 0;
var userBatting = true;
var userChoice = 0;
var compBatting = false;
var sts = document.getElementById("status");
var sts2 = document.getElementById("status2");
var sts3 = document.getElementById("status3");

function updateScore(value) {
    userChoice = value;
    var compChoice = Math.floor(Math.random() * 6);
    if (userBatting == true) {
        score += value;
        
        sts.innerHTML = "You are batting ";
        sts.style.fontSize='40px';
        document.getElementById("user-score").innerHTML = "Your Score : " + score;
        
        document.getElementById("userChoice").innerHTML = "You click : " + userChoice;
        document.getElementById("compChoice").innerHTML = "From Computer: " + compChoice;

        if (userChoice == compChoice) {
            playerOut();
        }
    }
    if (userBatting == false && compBatting == true) {
        computerScore += compChoice;
        document.getElementById("cmpSrc").innerHTML = "Computer's score is: " + computerScore;
        document.getElementById("compChoice").innerHTML = "Computer gives : " + compChoice;
        document.getElementById("userChoice").innerHTML = "You give: " + userChoice;
        document.getElementById("user-score").innerHTML = "Your Score : " + score;

        if (compChoice == userChoice && userBatting == false) {
            computerOut();
        }
    }
}

function playerOut() {
    sts.innerHTML = "Out!!";
    compBatting = true;
    userBatting = false;
    userChoice = 0;
    const out = setTimeout(calling, 1000);
    function calling() {
        sts.innerHTML = "Computer is Batting";
        sts.style.fontSize='40px';
    }

    document.getElementById("userChoice").innerHTML = ' ';
}

function computerOut() {
    if (computerScore > score) {
        computerWin();
    } else {
        userWin();
    }
}

function userWin() {
    sts.innerHTML = '';
    sts2.innerHTML = "You are a winner";
    sts2.style.fontSize='50px';
    sts2.style.color='yellow';
}

function computerWin() {
    sts.innerHTML = '';
    sts3.innerHTML = "Computer is a winner";
    sts3.style.color='darkbrown';
    sts3.style.fontSize='50px';
}
