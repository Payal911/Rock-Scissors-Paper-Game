let userScore=0;
let comScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#com-score");



const genCompChoice=()=>{
    const options=["rock", "paper", "scissor"];
    const randIdx= Math.floor(Math.random()*3);
    return options[randIdx];
//rock, papaer, scissor
};

const drowGame=()=>{ 
    msg.innerText="Game was Drow. play again.";
    msg.style.backgroundColor="#081b31";
};

const showWinner = (userWin, userChoice, comChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText=`You Win! Your ${userChoice} beats ${comChoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        comScore++;
        compScorePara.innerText=comScore;
        msg.innerText=`You Lost! ${comChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
};


const playGame = (userChoice) => {
 //generate computer choice-modular
 const comChoice=genCompChoice();
if(userChoice===comChoice){
   //drow 
   drowGame();
}else{
    let userWin=true;
    if(userChoice==="rock"){
        //scissor, paper
        userWin=comChoice==="papar" ? false : true;
    }
    else if(userChoice==="paper"){
        //rock, scissor

userWin=comChoice==="scissor" ? false: true;    
}
else{
    //rock, paper
    userWin=comChoice==="rock" ? false: true;
}
showWinner(userWin, userChoice, comChoice)
}

};


choices.forEach((choice)=>{
choice.addEventListener("click",()=>{
    const userChoice=choice.getAttribute("id");
    playGame(userChoice);
});
});