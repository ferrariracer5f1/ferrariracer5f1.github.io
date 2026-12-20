import { animate } from "animejs";

const poster = document.querySelector("#poster");
const basePoster = document.querySelector(".base-poster");

let isDamaged = false;
let isAnimating = false;

poster.addEventListener("click", () => {
    if (isAnimating) return;

    isAnimating = true;

    if (!isDamaged) {
        // Base to Damaged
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
        // Damaged to Base
        animate(basePoster, {
            scale: [1.15, 1],
            rotate: [-2, 0],
            opacity: [0, 1],
            duration: 700,
            ease: "outBack",

            onComplete: () => {
                isDamaged = false;
                isAnimating = false;
            }
        });
    }
});