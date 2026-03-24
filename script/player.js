const BOT = 'bot';
const TOP = 'top'
const RIGHT = 'right'
const LEFT = 'left'
const board = document.getElementById("board");

class Player{
    constructor(x,y){
        this.x = x;
        this.y = y;
        this.r = 2;
        this.rot = TOP;
        this.initalPosition = {
            x : x,
            y : y,
            r : 2,
            rot: TOP
        }
    }

    realign(){
        move(this.x, this.y)
    }

    insertPlayer(){
        loadPlayer(this.x, this.y, this.r);
    };

    forward(){
        if(this.rot == BOT){
            this.y++;
        }else
        if(this.rot == TOP){
            this.y--;
        }else
        if(this.rot == RIGHT){
            this.x++;
        }else
        if(this.rot == LEFT){
            this.x--;
        }
        move(this.x, this.y);
    };

    backward(){
        if(this.rot == BOT){
            this.y--;
        }else
        if(this.rot == TOP){
            this.y++;
        }else
        if(this.rot == RIGHT){
            this.x--;
        }else
        if(this.rot == LEFT){
            this.x++;
        }
        move(this.x, this.y);

    };

    rotateLeft(){
        if(this.rot == BOT){
            this.rot = RIGHT; 
        }else
        if(this.rot == TOP){
            this.rot = LEFT;
        }else
        if(this.rot == RIGHT){
            this.rot = TOP;
        }else
        if(this.rot == LEFT){
            this.rot = BOT;
        }
        this.r--;
        rotate(this.r);
    }

    rotateRight(){
        if(this.rot == BOT){
            this.rot = LEFT; 
        }else
        if(this.rot == TOP){
            this.rot = RIGHT;
        }else
        if(this.rot == RIGHT){
            this.rot = BOT;
        }else
        if(this.rot == LEFT){
            this.rot = TOP;
        }
        this.r++;
        rotate(this.r);
    }

    resetPosition(){
        this.x = this.initalPosition.x;
        this.y = this.initalPosition.y;
        this.r = this.initalPosition.r;
        this.rot = this.initalPosition.rot;
        move(this.x, this.y);
        rotate(this.r);
    }
}

function rotate(r){
    var player = document.getElementById("player");
    player.style.rotate = getDeg(r);
}

function move(x, y){
    var player = document.getElementById("player");
    player.style.top = getYPosition(y);
    player.style.left = getXPosition(x, y);
}

function loadPlayer(x, y, r) {
    var player = document.createElement("div");
    player.classList.add("player");
    player.id = "player";
    player.style.top = getYPosition(y);
    player.style.left = getXPosition(x, y);
    player.style.rotate = getDeg(r);
    player.classList.add('transition');
    board.appendChild(player);
}

function getDeg(r){
    return (r * 90 )+ 'deg';
}

function getXPosition(x, y){
    const lines = board.querySelectorAll(".line");
    const boxes = lines[y].querySelectorAll(".box");
    return (boxes[x].offsetLeft + boxes[x].clientLeft)+ 'px';;
}

function getYPosition(y){
    const lines = board.querySelectorAll(".line");
    return (lines[y].offsetTop + lines[y].clientTop) + 'px'; 
}

export {Player};