class Board{
    constructor(x, y){
        this.x = x;
        this.y = y;
    }

    getLimitX(){
        return this.x-1;
    }
    getLimitY(){
        return this.y-1;
    }

    renderBoard(){
        let boardDiv = document.getElementById("board");
        for (var i = 0; i < this.y; i++) {
            boardDiv.appendChild(this.generateLine(i));
        }
    }

    generateLine(id){
        var line = document.createElement("div");
        line.classList.add("line");
        line.id = id;

        for (var i = 0; i < this.x; i++) {
            line.appendChild(this.generateBox(`${id}${i}`));
        }

        return line;
    }

    generateBox(id){
        var square = document.createElement("div");
        square.classList.add("box");
        square.id = id;
        return square;
    }
}

export {Board};