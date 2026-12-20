import { animate } from "animejs";

const poster = document.querySelector("#poster");
const basePoster = document.querySelector(".base-poster");

let isDamaged = false;
let isAnimating = false;

function playRandomSound() {
    const index = Math.floor(Math.random() * 6) + 1;
    
    if (isDamaged) {
        var audio = new Audio(`sounds/poster_place_${index}.mp3`);
    } else {
        var audio = new Audio(`sounds/poster_destroy_${index}.mp3`);
    }
    audio.play().catch(error => {
        console.error("Audio playback failed:", error);
    });
}

poster.addEventListener("click", () => {
    console.log("Poster clicked");
    if (isAnimating) return;

    isAnimating = true;

    if (!isDamaged) {
        // Base → Damaged
        playRandomSound();
        animate(basePoster, {
            opacity: 0,
            duration: 600,
            ease: "inOutQuad",

            onComplete: () => {
                isDamaged = true;
                isAnimating = false;
            }
        });
    } else {
        // Damaged → Base
        playRandomSound();
        animate(basePoster, {
            scale: [1.15, 1],
            rotate: [-2, 0],
            opacity: [0, 1],
            duration: 700,
            ease: "outCubic",

            onComplete: () => {
                isDamaged = false;
                isAnimating = false;
            }
        });
    }
});