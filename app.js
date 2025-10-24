const bird = document.getElementById("bird");
const button = document.getElementById("start");
document.addEventListener("keydown", jump);
document.addEventListener("click", jump);

let height = 0;
let bestScore;
let score = 0;
let canStart = true;

if (localStorage.getItem("bestScore") === null) {
    localStorage.setItem("bestScore", 0);
}
bestScore = localStorage.getItem("bestScore");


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
    setTimeout(()=>{canStart = false;}, 1)
    newTower();
    newTowers = setInterval(newTower, 3000);
    moveTower = setInterval(moveTowers, 30);
    fallInterval = setInterval(fall, 10);
    button.style.display = "none";
    document.getElementById("score").style.display = "none";
    document.getElementById("hiddenScore1").style.display = "block";
    document.getElementById("hiddenScore2").style.display = "block";
    update();
}}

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
    removeTowers();
};

function removeTowers() {
  document.querySelectorAll('.tower').forEach(el => el.remove());
}





function refreshHeight(){
    if (bird) {
        bird.style.top = `${height}px`;
    }
}
refreshHeight();



function newTower(){
    const theNewTower = document.createElement("div");
    theNewTower.classList.add("tower");
    theNewTower.innerHTML ='<div class="upper"></div><div class="middle"></div><div class="lower"></div>';
    theNewTower.style.zIndex = 2;

    theNewTower.style.top = `${generateRandom()}%`;
    
    document.body.append(theNewTower);
}


// legteteje: -78%
// legalja: -22%


function generateRandom(){
let random = Math.floor(Math.random()*56)+22;
return (random * -1);};




const towers = function getTowers(){
    const towers = document.querySelectorAll(".tower");
    return towers;
}

function moveTowers() {
    const towers = document.querySelectorAll(".tower");
  towers.forEach(tower => {
    const currentRight = parseFloat(getComputedStyle(tower).right) || 0;
    tower.style.right = (currentRight + 8) + 'px';
  });
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) {
      gameOver();
    }
  });
}, {});

observer.observe(bird);


function checkCollision() {
    const birdRect = bird.getBoundingClientRect();
    const towers = document.querySelectorAll('.tower');

    towers.forEach(tower => {
        const upperRect = tower.querySelector('.upper').getBoundingClientRect();
        const middleRect = tower.querySelector('.middle').getBoundingClientRect();
        const lowerRect = tower.querySelector('.lower').getBoundingClientRect();

        if (rectIntersect(birdRect, upperRect) || rectIntersect(birdRect, lowerRect)) {
            setTimeout(gameOver, 100);
        }

        if (rectIntersect(birdRect, middleRect)) {
            score++;
            document.getElementById("hiddenScore1").textContent = score;
        }
    });
}

function rectIntersect(r1, r2) {
    return !(r2.left > r1.right || 
             r2.right < r1.left || 
             r2.top > r1.bottom ||
             r2.bottom < r1.top);
}

setInterval(checkCollision, 10);
