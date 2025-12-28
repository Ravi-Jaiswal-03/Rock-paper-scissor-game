let userScore = 0;
let compScore = 0;

// console.log("hello")
const options = document.querySelectorAll(".option");
const msg = document.querySelector("#msg");


  const userScorepara = document.querySelector ("#user-sco");
  const compScorepara = document.querySelector ("#comp-sco");

const gencCmputerOption = () => {
    const choise =["rock","paper","seccior"];
    const randIdx = Math.floor(Math.random() *3);
    return choise[randIdx];
};

const drawGame= () =>{
    console.log("Game is draw");
    msg.innerText ="Game Draw... try Again!";
    msg.style.color = "black"
};

const showWinner = (userWin , useroption , comOption) => {
    if(userWin===true){
        userScore++;
        userScorepara.innerText =  userScore;
         console.log("user win"); 
         msg.innerText =`You Win ! your ${useroption} beats ${comOption}`;
         msg.style.color = "black";
    }
    else{
        compScore++;
        compScorepara.innerText =  compScore;

        console.log("user lose");
        msg.innerText =`You loss ! your ${comOption} beats ${useroption}`;;
        msg.style.color = "red";
    }

};

const playGame =  (useroption)  =>{
    console.log("user option =", useroption);
    const comOption = gencCmputerOption();  
    console.log("comp choise=",comOption);

    if(useroption=== comOption){
        drawGame();
    } else{
        let userWin = true;
        if(useroption === "rock"){
            userWin= comOption=== "paper"  ? false :true;
        }
        else if(useroption==="paper"){
            userWin= comOption=== "seccior"  ? false :true;
        }
        else{
            userWin= comOption=== "rock"  ? false :true;
        }
     showWinner(userWin, useroption,comOption);
    }

};



// console.log(options)
options.forEach((option) => {
    
    option.addEventListener("click",() =>{
        const useroption = option.getAttribute("id");
        playGame(useroption);
         
    });
});

