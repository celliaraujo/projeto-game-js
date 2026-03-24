const som_LOSE = new Audio('sounds/lose.mp3');
const som_WIN = new Audio('sounds/win.mp3');

function showFinalScreen(win){
    let objEndGame = document.getElementById("end-game");
    objEndGame.classList.add("end-game");

    let div = document.createElement("div");

    let objGameResult = document.createElement("div");
    objGameResult.classList.add("result");
    if(win){
        objGameResult.id = "win";
        som_WIN.play();
    }else{
        objGameResult.id = "lose";
        som_LOSE.play();
    }

    let btnJogarN = document.createElement("button");
    btnJogarN.classList.add("jogar");
    btnJogarN.setAttribute("onclick", "location.href='./index.html'");
    
    objGameResult.appendChild(btnJogarN);
    div.appendChild(objGameResult);
    
    objEndGame.appendChild(div);
}

export {showFinalScreen};