const bird = document.getElementById("bird");
const button = document.getElementById("start");
document.addEventListener("keydown", jump);
document.addEventListener("click", jump);

let height = 0;
let bestScore = 0;
let score = 0;
let canStart = true;
let towerSpeed = 8; // ✅ tower base speed

if (localStorage.getItem("bestScore") === null) {
    localStorage.setItem("bestScore", "0");
}

function getBestScore(){
    bestScore = parseInt(localStorage.getItem("bestScore") || "0", 10);
    if (isNaN(bestScore)) bestScore = 0;
    return bestScore;
};
getBestScore();
document.getElementById("bestScorePoint").textContent = getBestScore();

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
        i = 0;
        towerSpeed = 8; // ✅ reset tower speed at the start
        setTimeout(()=>{canStart = false;}, 1)
        newTower();
        newTowers = setInterval(newTower, 3000);
        moveTower = setInterval(moveTowers, 30);
        fallInterval = setInterval(fall, 10);
        button.style.display = "none";
        document.getElementById("score").style.display = "none";
        document.getElementById("hiddenScore1").style.display = "block";
        document.getElementById("hiddenScore2").style.display = "block";

        document.getElementById("hiddenScorePoints2").textContent = getBestScore();
    }
}

function gameOver(){
    clearInterval(newTowers);
    clearInterval(moveTower);
    clearInterval(fallInterval);
    height = 0;
    refreshHeight();
    bird.style.rotate = "0deg";

    const final = getFinalScore();
    window.alert(`Your score is ${final}`);

    if(final > getBestScore()){
        bestScore = final;
        localStorage.setItem("bestScore", String(bestScore));
    }

    document.getElementById("bestScorePoint").textContent = getBestScore();

    score = 0;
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
    theNewTower.innerHTML =`
    <div class="upper"></div>
    <div class="middle"></div>
    <div class="lower"></div>`;
    theNewTower.style.zIndex = 2;

    theNewTower.style.top = generateRandom();
    document.body.append(theNewTower);
}

function generateRandom(){
    let random = Math.floor(Math.random() * 50) + 25;
    return `${(random * -1)}%`;
};

function getFinalScore(){
    return (Math.floor(score / 66));
}

const towers = function getTowers(){
    const towers = document.querySelectorAll(".tower");
    return towers;
}

function moveTowers() {
    const towers = document.querySelectorAll(".tower");
    towers.forEach(tower => {
        const currentRight = parseFloat(getComputedStyle(tower).right) || 0;
        tower.style.right = (currentRight + towerSpeed) + 'px'; // ✅ use towerSpeed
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

let i = 0;
function checkCollision() {
    const birdRect = bird.getBoundingClientRect();
    const towers = document.querySelectorAll('.tower');

    towers.forEach(tower => {
        const upperRect = tower.querySelector('.upper').getBoundingClientRect();
        const middleRect = tower.querySelector('.middle').getBoundingClientRect();
        const lowerRect = tower.querySelector('.lower').getBoundingClientRect();

        if (rectIntersect(birdRect, upperRect) || rectIntersect(birdRect, lowerRect)) {
            if (i === 0){
                i++;
                gameOver();
            }
        }

        if (rectIntersect(birdRect, middleRect)) {
            score++;
            const displayed = getFinalScore();
            document.getElementById("hiddenScorePoints1").textContent = displayed;

            // ✅ every 10 points → increase tower speed slightly
            if (displayed % 10 === 0 && displayed > 0) {
                towerSpeed += 1;
            }

            if(displayed > getBestScore()){
                bestScore = displayed;
                localStorage.setItem("bestScore", String(bestScore));
                document.getElementById("hiddenScorePoints2").textContent = bestScore;
            }
        }
    });
}
getBestScore();
document.getElementById("hiddenScorePoints2").textContent = bestScore;

function rectIntersect(r1, r2) {
    return !(r2.left > r1.right || 
             r2.right < r1.left || 
             r2.top > r1.bottom ||
             r2.bottom < r1.top);
}

setInterval(checkCollision, 10);
