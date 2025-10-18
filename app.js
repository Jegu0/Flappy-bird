const bird = document.getElementById("bird");
const button = document.getElementById("start");
window.addEventListener("keydown", jump);

let height = 0;
let bestScore;
let score = 0;
let canStart = true;

if(bestScore === undefined){
    localStorage.setItem("bestScore", 0);
    bestScore = localStorage.getItem("bestScore");
}
else{
    bestScore = localStorage.getItem("bestScore");
}

function fall(){
    if (!canStart){
        height += 50;
        setTimeout(fall, 1000);
        refreshHeight();
        bird.style.rotate = "30deg";
    }
    else{
        gameOver();
    }
};
function jump(){
    if(!canStart){
    height -= 50;
    refreshHeight();
    bird.style.rotate = "-30deg";}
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
    document.getElementById("bestScorePoint").textContent = bestScore;


    canStart = true;
    button.style.display = "block";
    document.getElementById("score").style.display = "flex";
    document.getElementById("hiddenScore1").style.display = "none";
    document.getElementById("hiddenScore2").style.display = "none";
};
function refreshHeight(){
    if (bird) {
        bird.style.top = `${height}px`;
    }
}
refreshHeight();




function startGame(){
    if(canStart){
    canStart = false;
    fall();
    button.style.display = "none";
    document.getElementById("score").style.display = "none";
    document.getElementById("hiddenScore1").style.display = "block";
    document.getElementById("hiddenScore2").style.display = "block";
}
}