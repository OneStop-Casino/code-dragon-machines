const video = document.getElementById("videoPlayer");
const startButton = document.getElementById("startButton");
const leverButton = document.getElementById("leverButton");
const qrButton = document.getElementById("qrButton");

let gameFinished = false;

qrButton.href = QR_LINK;

/* COVER */

function playCover() {

    video.pause();

    video.src = "assets/COVER.mp4";
    video.load();
    video.loop = true;
    video.muted = true;
    video.currentTime = 0;

    startButton.style.display = "block";
    leverButton.style.display = "none";
    qrButton.style.display = "none";

    video.play().catch(() => {});

}

/* LEVER */

function playLever() {

    startButton.style.display = "none";

    video.pause();

    video.src = "assets/1.mp4";
    video.load();
    video.loop = true;
    video.muted = false;
    video.currentTime = 0;

    leverButton.style.display = "block";

    video.play();

}

/* SPIN */

function playSpin() {

    if (gameFinished) return;

    leverButton.style.display = "none";

    video.pause();

    video.src = "assets/" + PRIZE_VIDEO;
    video.load();
    video.loop = false;
    video.muted = false;
    video.currentTime = 0;

    video.play();

}

/* QR */

function playQR() {

    gameFinished = true;

    video.pause();

    video.src = "assets/" + QR_VIDEO;
    video.load();
    video.loop = true;
    video.muted = false;
    video.currentTime = 0;

    qrButton.style.display = "block";

    video.play();

}

/* BUTTONS */

startButton.onclick = playLever;

leverButton.onclick = playSpin;

/* VIDEO END */

video.onended = function () {

    if (video.src.includes(PRIZE_VIDEO)) {
        playQR();
    }

};

/* START */

playCover();