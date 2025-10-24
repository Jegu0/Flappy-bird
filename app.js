const bird = document.getElementById("bird");
const button = document.getElementById("start");
document.addEventListener("keydown", jump);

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
        height += 1;
        refreshHeight();
        bird.style.rotate = "30deg";
    }
    else{
        gameOver();
    }
};
function jump(){
    if(!canStart){
    clearInterval(fallInterval);
    const jumpInterval = setInterval(() => {
            height -= 1.5;
            refreshHeight();
            bird.style.rotate = "-30deg";
        }, 10);
    setTimeout(() => {
        clearInterval(jumpInterval);
        clearInterval(fallInterval);
        fallInterval = setInterval(fall, 10);
    }, 400);
    }
};

let newTowers;
let moveTower;
let fallInterval;


function startGame(){
    if(canStart){
    canStart = false;
    //newTowers = setInterval(newTower, 1000);
    //moveTower = setInterval(moveTowers, 2000);
    fallInterval = setInterval(fall, 10);
    bird.addEventListener("keydown", jump);
    button.style.display = "none";
    document.getElementById("score").style.display = "none";
    document.getElementById("hiddenScore1").style.display = "block";
    document.getElementById("hiddenScore2").style.display = "block";
}
}

function gameOver(){
    clearInterval(newTowers);
    clearInterval(moveTower);
    clearInterval(fallInterval);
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






const towerStructure = 
        `
        <div class="tower">
            <div class="upper"></div>
            <div class="middle"></div>
            <div class="lower"></div>
        </div>
        `

/*
let tower = 78;
function negate(){
    tower *= -1;
}
negate();



function generateRandom(){
let random = Math.floor(Math.random()*56)+22;
tower = random;
negate();};



function newTower(){
    document.querySelector("body").innerHTML += towerStructure;
    generateRandom();
};



const towers = function getTowers(){
    const towers = document.querySelectorAll(".tower");
    return towers;
}

function moveTowers(){
    const towers = towers();
    towers.forEach((el) => {
        const current = parseInt(el.style.right, 10) || 0;
        el.style.right = (current + 300) + "px";
    });



};*/