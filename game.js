
// ==============================
// KHỞI TẠO GAME
// ==============================

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");


// ==============================
// HÌNH ẢNH
// ==============================

const background = new Image();
const jeongyo = new Image();
const pio = new Image();
const obstacle = new Image();


// ==============================
// ÂM THANH
// ==============================

const eatSound = new Audio("chmp.ogg");
const failSound = new Audio("over.ogg");
const bgMusic = new Audio("bgm.ogg");

bgMusic.loop = true;
bgMusic.volume = 0.4;

eatSound.volume = 0.8;
failSound.volume = 0.8;

let musicStarted = false;

function startMusic() {

    if (!musicStarted && !gameOver) {

        bgMusic.play().then(() => {
            musicStarted = true;
        }).catch(() => {});

    }

}


// ==============================
// TỐC ĐỘ
// ==============================

const isMobile =
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

const speed = isMobile ? 4.5 : 6;

let obstacleSpeed = isMobile ? 2.8 : 3.5;

const speedIncrease = isMobile ? 0.05 : 0.08;


// ==============================
// KÍCH THƯỚC NHÂN VẬT
// ==============================

const jeongyoSize = 180;
const pioSize = 180;
const obstacleSize = 90;


// ==============================
// VỊ TRÍ NHÂN VẬT
// ==============================

// Sói Jeongyo

let jeongyoX = 100;
let jeongyoY = 380;

// Cừu Pio

let pioX = 500;
let pioY = jeongyoY;

// Khomgia thứ nhất

let obstacleX =
    Math.random() * (canvas.width - obstacleSize);

let obstacleY = -120;

// Khomgia thứ hai

let obstacle2X =
    Math.random() * (canvas.width - obstacleSize);

let obstacle2Y = -350;


// ==============================
// TRẠNG THÁI GAME
// ==============================

let score = 0;
let lives = 3;
let gameOver = false;
let invincible = 0;

const keys = {};


// ==============================
// ĐIỀU KHIỂN BÀN PHÍM
// ==============================

document.addEventListener("keydown", (e) => {

    if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowRight"
    ) {

        e.preventDefault();

        keys[e.key] = true;

    }

    if (e.key.toLowerCase() === "r" && gameOver) {

        location.reload();

    }

    startMusic();

});

document.addEventListener("keyup", (e) => {

    keys[e.key] = false;

});


// ==============================
// ĐIỀU KHIỂN CẢM ỨNG VÀ CHUỘT
// ==============================

function setupButton(button, direction) {

    button.addEventListener("pointerdown", (e) => {

        e.preventDefault();

        if (gameOver) return;

        keys[direction] = true;

        startMusic();

        button.setPointerCapture(e.pointerId);

    });

    function release() {

        keys[direction] = false;

    }

    button.addEventListener("pointerup", release);

    button.addEventListener("pointercancel", release);

    button.addEventListener("lostpointercapture", release);

}

setupButton(leftBtn, "ArrowLeft");

setupButton(rightBtn, "ArrowRight");

window.addEventListener("blur", () => {

    keys["ArrowLeft"] = false;

    keys["ArrowRight"] = false;

});


// ==============================
// XỬ LÝ VA CHẠM
// ==============================

function checkCollision(
    x1, y1, w1, h1,
    x2, y2, w2, h2
) {

    return (
        x1 < x2 + w2 &&
        x1 + w1 > x2 &&
        y1 < y2 + h2 &&
        y1 + h1 > y2
    );

}


// ==============================
// MẤT MẠNG
// ==============================

function loseLife() {

    if (invincible > 0 || gameOver) return;

    lives--;

    failSound.currentTime = 0;

    failSound.play().catch(() => {});

    invincible = 60;

    if (lives <= 0) {

        lives = 0;

        gameOver = true;

        bgMusic.pause();

    }

}


// ==============================
// GAME LOOP
// ==============================

function gameLoop() {


    // ==========================
    // MÀN HÌNH GAME OVER
    // ==========================

    if (gameOver) {

        ctx.fillStyle = "rgba(0,0,0,0.65)";

        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        ctx.fillStyle = "white";

        ctx.textAlign = "center";

        ctx.font = "bold 60px Arial";

        ctx.fillText(
            "GAME OVER",
            400,
            220
        );

        ctx.font = "35px Arial";

        ctx.fillText(
            "Score: " + score,
            400,
            300
        );

        ctx.font = "25px Arial";

        ctx.fillText(
            "pi o ơi ăng dâu tây mí cún i mòoo ㅠㅠ",
            400,
            380
        );

        ctx.textAlign = "left";

        return;

    }


    // ==========================
    // XÓA MÀN HÌNH
    // ==========================

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    // ==========================
    // ĐIỀU KHIỂN SÓI JEONGYO
    // ==========================

    if (keys["ArrowLeft"]) {

        jeongyoX -= speed;

    }

    if (keys["ArrowRight"]) {

        jeongyoX += speed;

    }

    jeongyoX = Math.max(

        0,

        Math.min(
            jeongyoX,
            canvas.width - jeongyoSize
        )

    );


    // ==========================
    // VẼ BACKGROUND
    // ==========================

    ctx.drawImage(

        background,

        0,
        0,

        canvas.width,
        canvas.height

    );


    // ==========================
    // VẼ SÓI JEONGYO
    // ==========================

    if (invincible > 0) {

        invincible--;

        if (Math.floor(invincible / 6) % 2 === 0) {

            ctx.drawImage(

                jeongyo,

                jeongyoX,
                jeongyoY,

                jeongyoSize,
                jeongyoSize

            );

        }

    } else {

        ctx.drawImage(

            jeongyo,

            jeongyoX,
            jeongyoY,

            jeongyoSize,
            jeongyoSize

        );

    }


    // ==========================
    // KHOMGIA THỨ NHẤT
    // ==========================

    obstacleY += obstacleSpeed;

    if (obstacleY > canvas.height) {

        obstacleY = -obstacleSize;

        obstacleX = Math.random() *
            (canvas.width - obstacleSize);

        score++;

        obstacleSpeed += speedIncrease;

    }

    ctx.drawImage(

        obstacle,

        obstacleX,
        obstacleY,

        obstacleSize,
        obstacleSize

    );


    // ==========================
    // KHOMGIA THỨ HAI
    // ==========================

    obstacle2Y += obstacleSpeed + 1;

    if (obstacle2Y > canvas.height) {

        obstacle2Y = -350;

        obstacle2X = Math.random() *
            (canvas.width - obstacleSize);

    }

    ctx.drawImage(

        obstacle,

        obstacle2X,
        obstacle2Y,

        obstacleSize,
        obstacleSize

    );


    // ==========================
    // VẼ CỪU PIO
    // ==========================

    pioY = jeongyoY;

    ctx.drawImage(

        pio,

        pioX,
        pioY,

        pioSize,
        pioSize

    );


    // ==========================
    // ĐIỂM SỐ
    // ==========================

    ctx.fillStyle = "yellow";

    ctx.font = "bold 32px Arial";

    ctx.fillText(

        "⭐ " + score,

        20,
        40

    );


    // ==========================
    // SỐ MẠNG
    // ==========================

    ctx.fillStyle = "red";

    ctx.font = "bold 32px Arial";

    ctx.fillText(

        "❤️ " + lives,

        20,
        80

    );


    // ==========================
    // VA CHẠM KHOMGIA
    // ==========================

    const hitObstacle1 = checkCollision(

        jeongyoX,
        jeongyoY,
        jeongyoSize,
        jeongyoSize,

        obstacleX,
        obstacleY,
        obstacleSize,
        obstacleSize

    );

    const hitObstacle2 = checkCollision(

        jeongyoX,
        jeongyoY,
        jeongyoSize,
        jeongyoSize,

        obstacle2X,
        obstacle2Y,
        obstacleSize,
        obstacleSize

    );

    if (invincible === 0) {

        if (hitObstacle1) {

            loseLife();

            obstacleY = -obstacleSize;

            obstacleX = Math.random() *
                (canvas.width - obstacleSize);

        } else if (hitObstacle2) {

            loseLife();

            obstacle2Y = -350;

            obstacle2X = Math.random() *
                (canvas.width - obstacleSize);

        }

    }


    // ==========================
    // JEONGYO ĂN PIO
    // ==========================

    if (

        !gameOver &&

        checkCollision(

            jeongyoX,
            jeongyoY,
            jeongyoSize,
            jeongyoSize,

            pioX,
            pioY,
            pioSize,
            pioSize

        )

    ) {

        score += 5;

        eatSound.currentTime = 0;

        eatSound.play().catch(() => {});

        pioX = Math.random() *
            (canvas.width - pioSize);

        pioY = jeongyoY;

    }


    // ==========================
    // LẶP GAME
    // ==========================

    requestAnimationFrame(gameLoop);

}


// ==============================
// CHẠM ĐỂ CHƠI LẠI
// ==============================

canvas.addEventListener("click", () => {

    if (gameOver) {

        location.reload();

    } else {

        startMusic();

    }

});


// ==============================
// TẢI HÌNH ẢNH
// ==============================

function loadImage(img, src) {

    return new Promise((resolve, reject) => {

        img.onload = () => resolve(img);

        img.onerror = () => {

            reject(
                new Error("Không tải được file: " + src)
            );

        };

        img.src = src;

    });

}


// ==============================
// MÀN HÌNH LOADING
// ==============================

ctx.fillStyle = "white";

ctx.textAlign = "center";

ctx.font = "24px Arial";

ctx.fillText(

    "Đang tải game...",

    400,
    300

);


// ==============================
// BẮT ĐẦU GAME
// ==============================

Promise.all([

    loadImage(background, "bg.jpg"),

    loadImage(jeongyo, "sóijeongyo.PNG"),

    loadImage(pio, "cừupio.PNG"),

    loadImage(obstacle, "khomgia.png")

]).then(() => {

    ctx.textAlign = "left";

    gameLoop();

}).catch((error) => {

    console.error(error);

    ctx.clearRect(

        0,
        0,

        canvas.width,
        canvas.height

    );

    ctx.fillStyle = "white";

    ctx.textAlign = "center";

    ctx.font = "24px Arial";

    ctx.fillText(

        "Lỗi tải hình ảnh!",

        400,
        260

    );

    ctx.font = "18px Arial";

    ctx.fillText(

        error.message,

        400,
        310

    );

    ctx.fillText(

        "Hãy kiểm tra lại tên file.",

        400,
        350

    );

});
