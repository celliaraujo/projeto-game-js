const board = document.getElementById("board");
const objective_txt = document.getElementById("objective-txt");
class Objective{
    constructor(x, y){
        this.x = x;
        this.y = y;
    }

    insertObj(object,){
        loadObject(object, this.x, this.y);
    };

    realign(){
        const objective = document.getElementById("objective");
        objective.style.top = getYPosition(this.y);
        objective.style.left = getXPosition(this.x, this.y);
    }
}

function loadObject(object, x, y){
    let objDiv = document.createElement("div");
    objDiv.classList.add("obj");
    objDiv.id = "objective"
    objDiv.style.backgroundImage = `url('./img/objectives/${object}.png')`;
    objDiv.style.top = getYPosition(y);
    objDiv.style.left = getXPosition(x, y);
    board.appendChild(objDiv);
    objective_txt.innerText = getObjName(object);
}

function getXPosition(x, y){
    const lines = board.querySelectorAll(".line");
    const boxes = lines[y].querySelectorAll(".box");
    return (boxes[x].offsetLeft + boxes[x].clientLeft) + 'px';
}

function getYPosition(y){
    const lines = board.querySelectorAll(".line");
    return (lines[y].offsetTop + lines[y].clientTop )+ 'px';
}

function getObjName(objName){
    switch(objName){
        case 'camera': return 'A CÂMERA';
        case 'ferro': return 'O FERRO DE PASSAR ROUPA';
        case 'fogo': return 'O FOGO';
        case 'lampada': return 'A LÂMPADA';
        case 'martelo': return 'O MARTELO';
        case 'microondas': return 'O MICROONDAS';
        case 'notebook': return 'O NOTEBOOK';
        case 'relogio': return 'O RELÓGIO';
    }
}

export {Objective};