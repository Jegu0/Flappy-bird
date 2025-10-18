const bird = document.getElementById("bird");
const button = document.getElementById("start");
window.addEventListener("keydown", jump);

let height = 0;
let inPicture = true;
let bestScore;
let score = 0;

if(bestScore === undefined){
    localStorage.setItem("bestScore", 0);
    bestScore = localStorage.getItem("bestScore");
}
else{
    bestScore = localStorage.getItem("bestScore");
}

function fall(){
    if (inPicture === true){
        height += 50;
        setTimeout(fall, 1000);
        refreshHeight();
    }
    else{
        gameOver();
    }
};
function jump(){
    height -= 50;
    refreshHeight();
};
function gameOver(){
    height = 0;
    window.alert(`Your score is ${score}`);
    localStorage.setItem("score", score);
    if(score > bestScore){
        localStorage.setItem("bestScore", score);
            bestScore = localStorage.getItem("bestScore");
    }
    score=0;
};
function refreshHeight(){
    if (bird) {
        bird.style.top = `${height}px`;
    }
}
refreshHeight();


let canStart = true;

function startGame(){
    if(canStart){
    fall();
    canStart = false;
}
hideBtn();
}
function hideBtn(){
    button.style.display = "none";
}