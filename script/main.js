import { Board } from './board.js';
import { Player } from './player.js';
import { Objective } from './objectives.js';
import { Status } from './game_status.js';
import { showFinalScreen } from './end_game.js';

const som_TAP = new Audio('sounds/tap.mp3');
const som_WALK = new Audio('sounds/walk.wav')

let objetives = ['camera', 'ferro', 'fogo', 'lampada', 'martelo',
    'microondas', 'notebook', 'relogio'];

//geração do board

var board;
var player;
var objective;
var game;

board = new Board(5, 5);

board.renderBoard();

//geração do player

player = new Player(0, 4);

player.insertPlayer();

//geração do objetivo

function getRandomX() {
    return Math.floor(Math.random() * board.getLimitX());
}

function getRandomY() {
    return Math.floor(Math.random() * board.getLimitY());
}

function loadObjective() {
    var objective = new Objective(getRandomX(), getRandomY());
    while (checkCollision(player, objective)) {
        objective = new Objective(getRandomX(), getRandomY());
    }
    let position = Math.floor(Math.random() * objetives.length);
    let objetivo = objetives[position];
    objetives.splice(position, 1);
    objective.insertObj(objetivo);
    return objective;
}

objective = loadObjective();

//Controle status do game

game = new Status();
game.startLive();

var fase = 1

//checar colisao
function checkCollision(player, objective) {
    return player.x == objective.x && player.y == objective.y;
}

function boardWay(){
    const boxes = document.querySelectorAll(".box");
    var bx;
    var by;
    for(var i = 0; i < boxes.length; i++){
        by = boxes[i].id.slice(0,1);
        bx = boxes[i].id.slice(1);
        if(player.x == bx && player.y == by){
            boxes[i].classList.add("way");
            som_WALK.load();
            som_WALK.play();
        }
    }
}

function clearWay(){
    const wayBoxes = document.getElementsByClassName('way');
    while(wayBoxes.length > 0 ){
        wayBoxes[0].classList.remove("way");
    }
}



//global

async function go() {
    const cmdNodes = document.getElementById("cmd-list").childNodes;
    
    if (cmdNodes.length == 0) {
        return;
    }
    for (var i = 0; i < cmdNodes.length; i++) {
        let cmd = cmdNodes[i];
        boardWay();
        try{
            
            if (cmd.id == 'front') {
                player.forward();
                await delay(2);
            } else if (cmd.id == 'back') {
                player.backward();
                await delay(2);
            } else if (cmd.id == 'left') {
                player.rotateLeft();
                await delay(2);
            } else if (cmd.id == 'right') {
                player.rotateRight();
                await delay(2);
            }
        }catch(error){
            //alert("Movimento inválido");
        }        
    }

    if (checkCollision(player, objective)) {
        game.changeScore();
        if(!game.checkWin()){
            game.right();            
        }      
        document.querySelector("#objective").outerHTML = '';
        objective = loadObjective();
        
        if(game.checkWin()){            
            console.log("Fim de jogo");
            showFinalScreen(true);
        }               
    } else {        
        game.lostLives();
        if(!game.checkLives())game.wrong();
        if (game.checkLives()){
            showFinalScreen(false);
        } 
    };

    cmdList.innerHTML = '';
    player.resetPosition();
    game.changeLevel();
    clearWay();

}

const btnGo = document.getElementById("go");
btnGo.addEventListener('click', async () => {
    canClick = false;
    btnGo.disabled = true;
    som_TAP.play();
    go()
        .catch(
            (error) => {
                console.log(error);
                player.resetPosition();
            }
        ).finally(async () => {
            canClick = true;
            btnGo.disabled = false;
        })
});

window.onresize = resizeBoard;

async function resizeBoard() {
    var playerOnBoard = document.getElementById("player");

    if (playerOnBoard.classList.contains('transition')) {
        playerOnBoard.classList.remove('transition');
    }
    objective.realign();
    player.realign();
    await delay(2)
    if (!playerOnBoard.classList.contains('transition')) {
        playerOnBoard.classList.add('transition');
    }
}

function delay(sec) {
    return new Promise(resolve => setTimeout(resolve, (sec * 500)));
}

function log(functionName) {
    var timestamp = new Date();
    console.log(timestamp.toLocaleTimeString() + ' ' + timestamp.getMilliseconds() + ' ' + functionName);
}