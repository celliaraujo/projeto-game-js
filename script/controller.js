const cmdList = document.querySelector("#cmd-list")
let canClick = true;

const som_TAP = new Audio('sounds/tap.mp3');


function addCmd(cmdBt){
    if(!canClick) return;
    som_TAP.load();
    som_TAP.play();
    let cmd = document.createElement("div");
    cmd.setAttribute("onclick", "clearCmd(this)");
    cmd.classList.add('cmdBtn');
    if(cmdBt.id == 'front'){
        cmd.id = 'front';      
    }
    if(cmdBt.id == 'back'){
        cmd.id = 'back';
        
    }
    if(cmdBt.id == 'left'){
        cmd.id = 'left';
        
    }
    if(cmdBt.id == 'right'){
        cmd.id = 'right';
        
    }
    cmdList.appendChild(cmd);
    
}

function clearCmd(cmd){
    cmd.parentElement.removeChild(cmd);
}

function fullScreen(){
    if(document.fullscreenElement){
        document.exitFullscreen();
    }else {
        document.documentElement.requestFullscreen();;
    }
    
}