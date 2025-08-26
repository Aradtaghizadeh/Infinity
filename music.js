const play = ["images/play.png", "images/pause.png"]; // Add your image paths here
let currentIndex_1 = 0;
document.getElementById("play-button").addEventListener("click", () => {
currentIndex_1 = (currentIndex_1 + 1) % play.length; // Cycle through images
document.getElementById("play").src = play[currentIndex_1];
});

const pause = document.getElementById('play-button');
pause.addEventListener('click', () => {
pause.classList.toggle('paused');
});

const like = ["images/like.png", "images/liked.png"]; // Add your image paths here
let currentIndex_2 = 0;
document.getElementById("like-button").addEventListener("click", () => {
currentIndex_2 = (currentIndex_2 + 1) % like.length; // Cycle through images
document.getElementById("like").src = like[currentIndex_2];
});