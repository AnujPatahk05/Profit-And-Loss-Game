//Constants and variables
const rows = 12;
const columns = 12;
const playerRow = 12;

const startResetBtn = document.querySelector("#start-reset-btn");
const gameWindow = document.querySelector(".game-window");
const profitLossDisplay = document.querySelector("#profit-value");
const bonusDisplay = document.querySelector("#bonus");
const gameInfoPage = document.querySelector(".game-info");

const gameOverSound =  new Audio("../Sounds/gameOver.mp3");
const backgroundMusic = new Audio("../Sounds/backgroundMusic5.mp3");
const profitSound = new Audio("../Sounds/clickSound3.mp3");
const bonusSound = new Audio("../Sounds/clickSound7.mp3");
backgroundMusic.volume = 0.5;
backgroundMusic.loop = true;

let isRunning = false;

let playerCol = 2;
let playerLength = 3;
let playerDirection = 0;

let speed = 2;
let lastPaintTime = 0;

let boxInfo;

let boxDivArr = [[],[],[],[],[],[],[],[],[],[],[],[]];

let profit = 0;
let bonus = 0;
//Game functions:

function main(ctime) {
    window.requestAnimationFrame(main);
    if ((ctime - lastPaintTime) / 1000 < 1 / speed) {
        return;
    }
    lastPaintTime = ctime;
    gameEngine();
}


function settingValue(){
    playerCol = 2;

    boxInfo = [
        [{x:0,y:3,type:0,value:0},{x:0,y:7,type:0,value:0}],
        [{x:-1,y:2,type:0,value:0},{x:-1,y:5,type:0,value:0}],
        [{x:-2,y:10,type:0,value:0},{x:-2,y:12,type:0,value:0}],
        [{x:-3,y:1,type:0,value:0},{x:-3,y:11,type:0,value:0}],
        [{x:-4,y:5,type:0,value:0},{x:-4,y:8,type:0,value:0}],
        [{x:-5,y:4,type:0,value:0},{x:-5,y:9,type:0,value:0}],
        [{x:-6,y:1,type:0,value:0},{x:-6,y:12,type:0,value:0}],
        [{x:-7,y:10,type:0,value:0},{x:-7,y:11,type:0,value:0}],
        [{x:-8,y:3,type:0,value:0},{x:-8,y:7,type:0,value:0}],
        [{x:-9,y:4,type:0,value:0},{x:-9,y:10,type:0,value:0}],
        [{x:-10,y:9,type:0,value:0},{x:-10,y:1,type:0,value:0}],
        [{x:-11,y:6,type:0,value:0},{x:-11,y:7,type:0,value:0}]
    ];


    for(let i = 0;i < 12;i++){
        for(let j = 0;j < 2;j++){
            let a,b;
            let boxType = Math.floor(1+5*Math.random());//1,2:profit-box 3,4:loss-box, 5:danger-box
            boxInfo[i][j].type = boxType;
            if(boxType === 1 || boxType === 2){
                a = 1;
                b = 21;
            }else if(boxType === 3 ||boxType === 4){
                a = -1;
                b= -11;
            }else{
                a = 0;
                b = 0;
            }
            boxInfo[i][j].value = Math.floor(a + (b-a)*Math.random());
        }
    }
}


function gameOver(){
    backgroundMusic.pause();        
    gameOverSound.play();
    isRunning = false;
    startResetBtn.innerHTML = "Start";
}


function gameEngine(){
    gameWindow.innerHTML = "";

    if(!isRunning){
        return;
    }

    //Setting boxes:
    for(let i = 0;i < 12;i++){
        for(let j = 0;j < 2;j++){
            boxDivArr[i][j] = document.createElement("div");
            if(boxInfo[i][j].x > 0 && boxInfo[i][j].x <= rows){
                boxDivArr[i][j].style.gridRowStart = boxInfo[i][j].x;
                boxDivArr[i][j].style.gridColumnStart = boxInfo[i][j].y;

                boxDivArr[i][j].innerHTML = boxInfo[i][j].value;

                let boxType = boxInfo[i][j].type;
                if(boxType === 1 || boxType === 2){
                    boxDivArr[i][j].classList.add("profit-box");
                }else if(boxType === 3 ||boxType === 4){
                    boxDivArr[i][j].classList.add("loss-box");
                }else{
                    boxDivArr[i][j].classList.add("danger-box");
                }

            }

            gameWindow.appendChild(boxDivArr[i][j]);


            if((boxInfo[i][j].y === playerCol && boxInfo[i][j].x === playerRow )||
                (boxInfo[i][j].y === playerCol + 1 && boxInfo[i][j].x === playerRow)||
                (boxInfo[i][j].y === playerCol + 2&& boxInfo[i][j].x === playerRow)){
                    if(boxInfo[i][j].value === 0){
                        gameOver();
                        gameWindow.innerHTML = "";
                        return;
                    }
                    if(boxInfo[i][j].value > 0){
                        profitSound.play();
                    }
                    profit += boxInfo[i][j].value;
                    boxDivArr[i][j].style.opacity = "0";
            }


            boxInfo[i][j].x++;

            if(boxInfo[i][j].x > 12){
                
                boxInfo[i][j].x = 0;        
                let a,b;
                let boxType = Math.floor(1+5*Math.random());//1,2:profit-box 3,4:loss-box, 5:danger-box
                boxInfo[i][j].type = boxType;
                if(boxType === 1 || boxType === 2){
                    a = 1;
                    b = 21;
                }else if(boxType === 3 ||boxType === 4){
                    a = -1;
                    b= -11;
                }else{
                    a = 0;
                    b = 0;
                }
                boxInfo[i][j].value = Math.floor(a + (b-a)*Math.random());

            }


        }
    // Calculating Bonus
    if(profit >= 20){
        bonusSound.play();
        bonus++;
        profit = profit - 20;
    }

    //Display Score
    if(profit >= 0){
        profitLossDisplay.innerHTML = `Profit:${profit}`;
    }else{
        let loss = -1*profit;
        profitLossDisplay.innerHTML = `Loss:${loss}`;
    }

    //Display Bonus
    bonusDisplay.innerHTML = `Bonus:${bonus}`;



        if(profit <= -20){
        gameOver();
    }
}

    

    //Setting player Position:
    if(playerCol+1 < 11 && playerDirection === 1){
        playerCol++;
    }

    if(playerCol-1 > 0 && playerDirection === -1){
        playerCol--;
    }


    let playerDiv = document.createElement("div");
    playerDiv.style.gridRowStart = playerRow;
    playerDiv.style.gridColumnStart = playerCol;
    playerDiv.style.gridColumnEnd = playerCol + 3;
    playerDiv.classList.add("player");
    gameWindow.appendChild(playerDiv);


}

//Main Logic

let animationId = null;
startResetBtn.addEventListener("click",function(){
    backgroundMusic.play();
    settingValue();
    profit = 0;
    bonus = 0;
    if(!isRunning){
        playerDirection = 1;
        gameInfoPage.style.display = "none";
        gameWindow.classList.add("grid");
        isRunning = true;
        startResetBtn.innerHTML = "Reset";
        animationId = window.requestAnimationFrame(main);
    }else{
        isRunning = false;
        cancelAnimationFrame(animationId);
        animationId = null;
        lastPaintTime=0;
        startResetBtn.innerHTML = "Start";
    }
    
});

window.addEventListener("keydown",function(e){
    switch(e.key){
        case "ArrowRight":
            playerDirection = 1;
            break;
        case "ArrowLeft":
            playerDirection = -1;
    }
});

