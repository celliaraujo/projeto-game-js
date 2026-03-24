//vidas
const VIDAS = document.getElementById("lives");
const SCORE = document.getElementById("score");
const STARS = document.getElementsByClassName('nostar');

const som_POINT = new Audio('sounds/point.mp3');

const som_ERROR = new Audio('sounds/wrong.mp3');

//const mid = document.querySelector('.mid');

class Status {
    constructor() {
        this.lives = 3;
        this.level = 1;
        this.score = 0;
    };

    changeScore(){
        this.score++;
        som_POINT.play();
        newScore(this.score);
        console.log(this.score);
    };

    changeLevel(){
        this.level++;
    };

    startLive() {
        this.lives = 3;
        startLives(this.lives);

    };

    lostLives() {
        this.lives--;
        som_ERROR.play();
        lostLive();
    };

    checkWin(){
        return this.score == 5;
    };

    checkLives(){
        return this.lives == 0;
    };

    right(){
        msgRight();
    };

    wrong(){
        msgWrong();
    }
}

function delay(sec) {
    return new Promise(resolve => setTimeout(resolve, (sec * 1000)));
}

async function msgRight(){ // aqui ? ¬¬
    let divMessage = document.getElementById("message");
    divMessage.classList.add("message-right");
    divMessage.classList.add("transition-size");
    await delay(2)
    divMessage.classList.remove("transition-size");
    await delay(1)
    divMessage.classList.remove("message-right");    
}

async function msgWrong(){
    let divMessage = document.getElementById("message");
    divMessage.classList.add("message-wrong");
    divMessage.classList.add("transition-size");
    await delay(2)
    divMessage.classList.remove("transition-size");
    await delay(1)
    divMessage.classList.remove("message-wrong");
}

function lostLive() {
    VIDAS.lastChild.outerHTML = '';
}

function startLives(lives) {
    for (var i = 0; i < lives; i++) {
        const heart = document.createElement("div");
        heart.classList.add("heart");        
        VIDAS.appendChild(heart);
    }
    
}

function newScore(score){ 
    
    console.log(STARS);
    STARS[score - 1].classList.add('star');

    /*const star = document.createElement("div"); 
    star.classList.add("star");
    SCORE.appendChild(star);*/
}


export {Status};