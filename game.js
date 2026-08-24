const doll = document.getElementById("doll");
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");

let score = 0;
let time = 30;
let gameRunning = false;
let timer;

// เริ่มเกม
function startGame() {
    score = 0;
    time = 30;
    gameRunning = true;

    scoreText.textContent = score;
    timeText.textContent = time;

    moveDoll();

    clearInterval(timer);

    timer = setInterval(() => {
        time--;

        timeText.textContent = time;

        if (time <= 0) {
            endGame();
        }
    }, 1000);
}

// ยิงตุ๊กตา
doll.addEventListener("click", function () {

    if (!gameRunning) return;

    // เพิ่มคะแนน
    score++;
    scoreText.textContent = score;

    // ตุ๊กตาหายชั่วครู่
    doll.style.display = "none";

    // ยิงโดนแล้วกลับมาใหม่
    setTimeout(() => {
        if (gameRunning) {
            doll.style.display = "block";
            moveDoll();
        }
    }, 300);
});

// สุ่มตำแหน่งตุ๊กตา
function moveDoll() {

    const maxX = window.innerWidth - 120;
    const maxY = window.innerHeight - 180;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY + 100;

    doll.style.left = x + "px";
    doll.style.top = y + "px";
}

// จบเกม
function endGame() {

    gameRunning = false;

    clearInterval(timer);

    doll.style.display = "none";

    alert("หมดเวลา! 🎉\nคะแนนของคุณ: " + score);
}

// เริ่มเกม
startGame();
