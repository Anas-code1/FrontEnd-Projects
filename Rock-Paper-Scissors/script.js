let userScore = 0;
let computerScore = 0;
let msg = document.getElementById('msg');
let userScore_span = document.getElementById('user-score');
let computerScore_span = document.getElementById('computer-score');
const ComputerChoice=()=>{
    let options = ['rock', 'paper', 'scissors'];
    let randomNumber = Math.floor(Math.random()*3);
    return options[randomNumber];
}
const draw = () =>{
    msg.innerHTML = "It's a draw";
    msg.style.backgroundColor = "gray";
}
const showWinner = (userWin,userChoice, computerChoice) => {
    if(userWin){
        msg.innerHTML = `You Won! Your ${userChoice} beats ${computerChoice}`;
        msg.style.backgroundColor = "green";
        userScore++;
        userScore_span.innerHTML = userScore;
    }else{
        msg.innerHTML = `You Lost! Your ${userChoice} loses to ${computerChoice}`;
        msg.style.backgroundColor = "red";
        computerScore++;
        computerScore_span.innerHTML = computerScore;
    }
}

const playGame = (userChoice) =>{
    let computerChoice = ComputerChoice();
    if(userChoice === computerChoice) draw();
    else{
        let userWin=false;
        if(userChoice === 'rock'){
            userWin = computerChoice === 'scissors' ? true : false;
        }else if(userChoice === 'paper'){
            userWin = computerChoice === 'rock' ? true : false;
        }else{
            userWin = computerChoice === 'paper' ? true : false;
        }
        showWinner(userWin,userChoice,computerChoice);
    }
      
    
}
let choices = document.querySelectorAll('.choice');
choices.forEach(choice => choice.addEventListener('click', () => {
    let userChoice= choice.getAttribute('id');
    playGame(userChoice);
}));
